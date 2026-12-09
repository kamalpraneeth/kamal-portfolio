'use client';

import React, { useEffect, useRef } from 'react';
import { PROJECTS, type PortfolioProject } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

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
      const h = host.clientHeight || 340;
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
      const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 80);
      camera.position.set(0, 2.4, 13.0);

      const disposables: Array<{ dispose: () => void }> = [];

      const ambient = new THREE.AmbientLight(0x93abc7, theme === 'dark' ? 0.35 : 0.95);
      const sun = new THREE.DirectionalLight(0xf8fafc, 2.35);
      sun.position.set(10, 7, 9);
      const rim = new THREE.DirectionalLight(0x244c78, 0.65);
      rim.position.set(-8, -4, -6);
      scene.add(ambient, sun, rim);

      const loader = new THREE.TextureLoader();
      const earthTex = loader.load('/assets/space/earth-day.webp');
      earthTex.colorSpace = THREE.SRGBColorSpace;
      const moonTex = loader.load('/assets/space/moon-surface.webp');
      moonTex.colorSpace = THREE.SRGBColorSpace;
      const normalTex = loader.load('/assets/space/earth-normal.webp');
      disposables.push(earthTex, moonTex, normalTex);

      const planetEntries: Array<{
        project: PortfolioProject;
        group: InstanceType<typeof THREE.Group>;
        mesh: InstanceType<typeof THREE.Mesh>;
        mat: InstanceType<typeof THREE.MeshStandardMaterial>;
        xPos: number;
      }> = [];

      const spacing = isMob ? 2.15 : 2.65;
      const startX = -((PROJECTS.length - 1) * spacing) / 2;

      PROJECTS.forEach((project, idx) => {
        const x = startX + idx * spacing;
        const radius = project.tier === 'flagship' ? 0.7 : 0.54;

        // Subtle astronomical orbital path
        const arcGeo = new THREE.RingGeometry(Math.abs(x) + 0.9, Math.abs(x) + 0.915, 72);
        const arcMat = new THREE.MeshBasicMaterial({
          color: theme === 'dark' ? 0xa7c7e7 : 0x244c78,
          transparent: true,
          opacity: 0.15,
          side: THREE.DoubleSide,
        });
        const arc = new THREE.Mesh(arcGeo, arcMat);
        arc.rotation.x = Math.PI / 2.28;
        scene.add(arc);
        disposables.push(arcGeo, arcMat);

        const group = new THREE.Group();
        group.position.set(x, idx % 2 === 0 ? 0.18 : -0.18, (idx % 3 - 1) * 0.45);
        scene.add(group);

        const pGeo = new THREE.SphereGeometry(radius, isMob ? 24 : 40, isMob ? 24 : 40);
        const pMat = new THREE.MeshStandardMaterial({
          map: project.planet.textureKind === 'earth' ? earthTex : moonTex,
          normalMap: project.planet.textureKind === 'earth' ? normalTex : undefined,
          bumpMap: project.planet.textureKind === 'moon' ? moonTex : undefined,
          bumpScale: 0.035,
          color: new THREE.Color(project.planet.tint),
          roughness: project.planet.textureKind === 'earth' ? 0.58 : 0.85,
          metalness: 0.08,
        });
        const pMesh = new THREE.Mesh(pGeo, pMat);
        pMesh.userData = { projectId: project.id };
        group.add(pMesh);
        disposables.push(pGeo, pMat);

        if (project.planet.hasRing) {
          const rGeo = new THREE.RingGeometry(radius * 1.32, radius * 1.86, 52);
          const rMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(project.planet.ringColor),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.42,
          });
          const rMesh = new THREE.Mesh(rGeo, rMat);
          rMesh.rotation.set(Math.PI * 0.4, 0.22, -0.18);
          group.add(rMesh);
          disposables.push(rGeo, rMat);
        }

        planetEntries.push({ project, group, mesh: pMesh, mat: pMat, xPos: x });
      });

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (ev: MouseEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(planetEntries.map((p) => p.mesh));
        if (hits[0]?.object?.userData?.projectId) {
          onSelectRef.current(hits[0].object.userData.projectId as string);
        }
      };

      const onResize = () => {
        if (!hostRef.current) return;
        const nw = hostRef.current.clientWidth || 960;
        const nh = hostRef.current.clientHeight || 340;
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
        const activePlanet = planetEntries.find((p) => p.project.id === selectedRef.current);
        const camTargetX = activePlanet ? activePlanet.xPos * 0.36 : 0;
        const camTargetZ = activePlanet ? 11.2 : 13.0;

        camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 0.05);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 0.05);
        camera.lookAt(camera.position.x * 0.65, 0, 0);

        planetEntries.forEach((p, idx) => {
          const isSel = p.project.id === selectedRef.current;
          p.mesh.rotation.y = t * (0.12 + idx * 0.02);
          p.group.position.y = Math.sin(t * 0.65 + idx * 1.1) * 0.12;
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
                className="h-14 w-14 rounded-full border border-[var(--border-strong)] shadow-lg"
                style={{
                  background: `radial-gradient(circle at 30% 28%, #f8fafc 0%, ${p.planet.tint} 42%, #081426 92%)`,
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
