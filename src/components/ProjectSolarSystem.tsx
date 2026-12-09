'use client';

import React, { useEffect, useRef } from 'react';
import { PROJECTS, type PortfolioProject } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

const PLANET_VERT = `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorld;
  void main() {
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const PLANET_FRAG = `
  uniform float uTime;
  uniform float uSeed;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uAtmos;
  uniform float uSelected;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorld;

  float h3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float n3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 sp = normalize(vPos);
    float f = n3(sp * 3.4 + vec3(uSeed + uTime * 0.04, uSeed, 0.0)) * 0.65
            + n3(sp * 7.2 - vec3(0.0, uTime * 0.05, uSeed)) * 0.35;
    vec3 col = mix(uColorA, uColorB, smoothstep(0.28, 0.82, f));

    vec3 sun = normalize(vec3(0.8, 0.55, 0.45));
    float diff = smoothstep(-0.22, 0.95, dot(n, sun));
    vec3 viewDir = normalize(cameraPosition - vWorld);
    float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 2.7);

    vec3 outCol = col * (0.16 + 0.95 * diff) + uAtmos * (rim * (0.55 + 0.45 * uSelected));
    gl_FragColor = vec4(outCol, 1.0);
  }
`;

export function ProjectSolarSystem({
  selectedProjectId,
  onSelectProject,
  theme,
  reducedMotion,
}: {
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  theme: ThemeMode;
  reducedMotion: boolean;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedProjectId);
  const onSelectRef = useRef(onSelectProject);
  const webglReady = useWebGLSupport();

  useEffect(() => {
    selectedRef.current = selectedProjectId;
  }, [selectedProjectId]);

  useEffect(() => {
    onSelectRef.current = onSelectProject;
  }, [onSelectProject]);

  useEffect(() => {
    if (!webglReady || reducedMotion) return;
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let rafId = 0;
    let cleanupFn: (() => void) | null = null;
    let observer: IntersectionObserver | null = null;
    let started = false;

    const boot = async () => {
      if (started || disposed) return;
      started = true;
      const THREE = await import('three');
      if (disposed || !hostRef.current) return;

      const w = host.clientWidth || 960;
      const h = host.clientHeight || 360;
      const isMob = w < 640;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !isMob,
          powerPreference: isMob ? 'default' : 'high-performance',
        });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMob ? 1 : 1.6));
      renderer.setSize(w, h);
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 80);
      camera.position.set(0, 3.2, 13.5);

      const disposables: Array<{ dispose: () => void }> = [];

      // Warm central host starlight marker
      const starGeo = new THREE.SphereGeometry(0.42, 24, 24);
      const starMat = new THREE.MeshBasicMaterial({ color: 0xe9a85d });
      const starMesh = new THREE.Mesh(starGeo, starMat);
      scene.add(starMesh);
      disposables.push(starGeo, starMat);

      const planetMeshes: Array<{
        project: PortfolioProject;
        group: InstanceType<typeof THREE.Group>;
        mesh: InstanceType<typeof THREE.Mesh>;
        uniforms: { uTime: { value: number }; uSelected: { value: number } };
        xPos: number;
      }> = [];

      const spacing = isMob ? 2.1 : 2.65;
      const startX = -((PROJECTS.length - 1) * spacing) / 2;

      PROJECTS.forEach((project, idx) => {
        const x = startX + idx * spacing;
        const radius = project.tier === 'flagship' ? 0.68 : 0.52;

        // Faint astronomical orbit ellipse / arc hint
        const arcGeo = new THREE.RingGeometry(Math.abs(x) + 0.88, Math.abs(x) + 0.9, 64);
        const arcMat = new THREE.MeshBasicMaterial({
          color: theme === 'dark' ? 0x7952c7 : 0x5b37a6,
          transparent: true,
          opacity: 0.18,
          side: THREE.DoubleSide,
        });
        const arc = new THREE.Mesh(arcGeo, arcMat);
        arc.rotation.x = Math.PI / 2.25;
        scene.add(arc);
        disposables.push(arcGeo, arcMat);

        const group = new THREE.Group();
        group.position.set(x, idx % 2 === 0 ? 0.25 : -0.25, (idx % 3 - 1) * 0.45);
        scene.add(group);

        const uniforms = {
          uTime: { value: 0 },
          uSeed: { value: idx * 3.7 + 1.1 },
          uColorA: { value: new THREE.Color(project.planet.colorA) },
          uColorB: { value: new THREE.Color(project.planet.colorB) },
          uAtmos: { value: new THREE.Color(project.planet.atmosphere) },
          uSelected: { value: project.id === selectedRef.current ? 1.0 : 0.0 },
        };

        const pGeo = new THREE.SphereGeometry(radius, isMob ? 24 : 38, isMob ? 24 : 38);
        const pMat = new THREE.ShaderMaterial({
          vertexShader: PLANET_VERT,
          fragmentShader: PLANET_FRAG,
          uniforms,
        });
        const pMesh = new THREE.Mesh(pGeo, pMat);
        pMesh.userData = { projectId: project.id };
        group.add(pMesh);
        disposables.push(pGeo, pMat);

        if (project.planet.hasRing) {
          const rGeo = new THREE.RingGeometry(radius * 1.32, radius * 1.88, 48);
          const rMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(project.planet.ringColor),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.48,
          });
          const rMesh = new THREE.Mesh(rGeo, rMat);
          rMesh.rotation.set(Math.PI * 0.39, 0.2, -0.2);
          group.add(rMesh);
          disposables.push(rGeo, rMat);
        }

        planetMeshes.push({ project, group, mesh: pMesh, uniforms, xPos: x });
      });

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (ev: MouseEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(planetMeshes.map((p) => p.mesh));
        if (hits[0]?.object?.userData?.projectId) {
          onSelectRef.current(hits[0].object.userData.projectId as string);
        }
      };

      const onResize = () => {
        if (!hostRef.current) return;
        const nw = hostRef.current.clientWidth || 960;
        const nh = hostRef.current.clientHeight || 360;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };

      renderer.domElement.addEventListener('click', onClick);
      window.addEventListener('resize', onResize, { passive: true });

      const clock = new THREE.Clock();
      let paused = document.hidden;
      const onVis = () => {
        paused = document.hidden;
      };
      document.addEventListener('visibilitychange', onVis);

      const tick = () => {
        rafId = requestAnimationFrame(tick);
        if (paused) return;

        const t = clock.getElapsedTime();
        const activePlanet = planetMeshes.find((p) => p.project.id === selectedRef.current);
        const camTargetX = activePlanet ? activePlanet.xPos * 0.38 : 0;
        const camTargetZ = activePlanet ? 11.4 : 13.5;

        camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 0.05);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 0.05);
        camera.lookAt(camera.position.x * 0.65, 0, 0);

        planetMeshes.forEach((p, idx) => {
          const isSel = p.project.id === selectedRef.current;
          p.uniforms.uTime.value = t;
          p.uniforms.uSelected.value = THREE.MathUtils.lerp(
            p.uniforms.uSelected.value,
            isSel ? 1.0 : 0.0,
            0.08
          );
          p.mesh.rotation.y = t * (0.14 + idx * 0.02);
          p.group.position.y = Math.sin(t * 0.7 + idx * 1.1) * 0.16;
          const targetScale = isSel ? 1.24 : 0.94;
          p.group.scale.setScalar(THREE.MathUtils.lerp(p.group.scale.x, targetScale, 0.08));
        });

        renderer.render(scene, camera);
      };
      tick();

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        document.removeEventListener('visibilitychange', onVis);
        renderer.domElement.removeEventListener('click', onClick);
        window.removeEventListener('resize', onResize);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            boot();
            observer?.disconnect();
          }
        },
        { rootMargin: '180px 0px', threshold: 0.02 }
      );
      observer.observe(host);
    } else {
      boot();
    }

    return () => {
      disposed = true;
      observer?.disconnect();
      cleanupFn?.();
    };
  }, [webglReady, reducedMotion, theme]);

  if (!webglReady || reducedMotion) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-6 py-8">
        {PROJECTS.map((p) => {
          const isSel = p.id === selectedProjectId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectProject(p.id)}
              className={`group flex flex-col items-center gap-2 rounded-2xl p-3 transition ${
                isSel ? 'ring-1 ring-[var(--accent)]' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-14 w-14 rounded-full shadow-lg"
                style={{
                  background: `radial-gradient(circle at 32% 32%, ${p.planet.atmosphere}, ${p.planet.colorB} 45%, ${p.planet.colorA} 90%)`,
                }}
              />
              <span className="text-xs font-semibold text-[var(--text)]">{p.shortName}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label="Interactive five-planet project solar system"
      className="h-[260px] w-full cursor-pointer sm:h-[340px]"
    />
  );
}
