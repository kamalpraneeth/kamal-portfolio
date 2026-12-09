'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

const CORE_VERT = `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const CORE_FRAG = `
  uniform vec3 uAccent;
  uniform vec3 uCore;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 2.1);
    float scan = 0.5 + 0.5 * sin(n.y * 8.0 + uTime * 1.4);
    vec3 col = mix(uCore, uAccent, clamp(fresnel * 0.85 + scan * 0.18, 0.0, 1.0));
    float alpha = clamp(0.32 + fresnel * 0.65, 0.25, 0.96);
    gl_FragColor = vec4(col * (0.75 + fresnel * 0.85), alpha);
  }
`;

export function StaticUniverseBackdrop({ theme }: { theme: ThemeMode }) {
  const stroke = theme === 'dark' ? 'rgba(56,189,248,0.16)' : 'rgba(3,105,161,0.14)';
  const subtle = theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.07)';
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <radialGradient id="uniGlow" cx="74%" cy="48%" r="50%">
            <stop
              offset="0%"
              stopColor={theme === 'dark' ? '#38bdf8' : '#0369a1'}
              stopOpacity={theme === 'dark' ? '0.16' : '0.1'}
            />
            <stop
              offset="55%"
              stopColor={theme === 'dark' ? '#818cf8' : '#4338ca'}
              stopOpacity="0.05"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#uniGlow)" />
        <g transform="translate(1060 440)">
          <circle r="290" fill="none" stroke={subtle} strokeWidth="1" />
          <circle r="215" fill="none" stroke={stroke} strokeDasharray="6 6" strokeWidth="1.2" />
          <circle r="138" fill="none" stroke={subtle} strokeWidth="1" />
          <polygon points="0,-96 84,0 0,96 -84,0" fill="none" stroke={stroke} strokeWidth="1.5" />
          <line x1="-340" y1="0" x2="340" y2="0" stroke={subtle} strokeWidth="1" />
          <line x1="0" y1="-340" x2="0" y2="340" stroke={subtle} strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

export function EngineeringUniverseCanvas({
  theme,
  reducedMotion,
  active,
}: {
  theme: ThemeMode;
  reducedMotion: boolean;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const webglSupported = useWebGLSupport();
  const themeRef = useRef<ThemeMode>(theme);
  const [canvasOpacity, setCanvasOpacity] = useState(1);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!webglSupported || reducedMotion || !active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let rafId = 0;
    let cleanupFn: (() => void) | null = null;
    const nextFrame = () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });

    // Yield initial paint, then chunk Three.js initialization across frames so mobile TBT stays < 50ms
    const bootTimer = window.setTimeout(async () => {
      const THREE = await import('three');
      if (disposed || !canvasRef.current) return;
      await nextFrame();
      if (disposed || !canvasRef.current) return;

      const isMobile = window.innerWidth < 768;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: !isMobile,
          powerPreference: isMobile ? 'default' : 'high-performance',
        });
      } catch {
        return;
      }

      const setSize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const maxDpr = w < 768 ? 1 : 1.75;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        renderer.setSize(w, h, false);
      };
      setSize();

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        42,
        window.innerWidth / window.innerHeight,
        0.1,
        55
      );
      camera.position.set(0, 0.2, 7.6);

      await nextFrame();
      if (disposed) {
        renderer.dispose();
        return;
      }

      const disposables: Array<{ dispose: () => void }> = [];

      if (!isMobile) {
        const ambient = new THREE.AmbientLight(0xffffff, 0.95);
        const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.9);
        keyLight.position.set(5, 6, 7);
        scene.add(ambient, keyLight);
      }

      // Hero Signature Monolith Group (shifted cleanly right of Hero copy)
      const monolith = new THREE.Group();
      monolith.position.set(isMobile ? 0.55 : 2.15, isMobile ? -0.55 : 0.05, 0);
      monolith.scale.setScalar(isMobile ? 0.72 : 1);
      scene.add(monolith);

      const uniforms = {
        uAccent: { value: new THREE.Color(themeRef.current === 'dark' ? '#38bdf8' : '#0369a1') },
        uCore: { value: new THREE.Color(themeRef.current === 'dark' ? '#1e293b' : '#cbd5e1') },
        uTime: { value: 0 },
      };

      const coreGeo = new THREE.OctahedronGeometry(0.9, 1);
      const coreMat = new THREE.ShaderMaterial({
        vertexShader: CORE_VERT,
        fragmentShader: CORE_FRAG,
        transparent: true,
        uniforms,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      monolith.add(coreMesh);
      disposables.push(coreGeo, coreMat);

      const wireGeo = new THREE.IcosahedronGeometry(1.16, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: themeRef.current === 'dark' ? 0x38bdf8 : 0x0369a1,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      monolith.add(wireMesh);
      disposables.push(wireGeo, wireMat);

      await nextFrame();
      if (disposed) {
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }

      const metalMat = isMobile
        ? new THREE.MeshBasicMaterial({
            color: themeRef.current === 'dark' ? 0x94a3b8 : 0x334155,
          })
        : new THREE.MeshPhongMaterial({
            color: themeRef.current === 'dark' ? 0xcbd5e1 : 0x334155,
            specular: 0xe0f2fe,
            shininess: 92,
          });
      const darkMetalMat = isMobile
        ? new THREE.MeshBasicMaterial({
            color: themeRef.current === 'dark' ? 0x475569 : 0x64748b,
          })
        : new THREE.MeshPhongMaterial({
            color: themeRef.current === 'dark' ? 0x475569 : 0x64748b,
            specular: 0x38bdf8,
            shininess: 68,
          });
      disposables.push(metalMat, darkMetalMat);

      const segs = isMobile ? 32 : 78;
      const g1Geo = new THREE.TorusGeometry(1.54, 0.022, 8, segs);
      const g2Geo = new THREE.TorusGeometry(1.92, 0.017, 8, segs);
      const g1 = new THREE.Mesh(g1Geo, metalMat);
      const g2 = new THREE.Mesh(g2Geo, darkMetalMat);
      g1.rotation.set(Math.PI / 3, 0.4, 0);
      g2.rotation.set(-Math.PI / 4, -0.5, 0.3);
      monolith.add(g1, g2);
      disposables.push(g1Geo, g2Geo);

      let g3: InstanceType<typeof THREE.Mesh> | null = null;
      if (!isMobile) {
        const g3Geo = new THREE.TorusGeometry(2.3, 0.013, 10, segs);
        g3 = new THREE.Mesh(g3Geo, metalMat);
        g3.rotation.set(0.2, Math.PI / 2.6, -0.4);
        monolith.add(g3);
        disposables.push(g3Geo);
      }

      // Spatial Domain Nodes & Pathways
      const nodeOffsets: Array<[number, number, number]> = [
        [2.05, 0.88, -0.35],
        [-1.95, 1.05, 0.45],
        [1.8, -1.2, 0.65],
        [-1.85, -1.0, -0.45],
        [0.35, 2.15, -0.55],
        [-0.38, -2.05, 0.5],
      ];
      const satGeo = new THREE.OctahedronGeometry(0.13, 0);
      const pulseGeo = new THREE.SphereGeometry(0.042, 6, 6);
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const conduitMat = new THREE.LineBasicMaterial({
        color: themeRef.current === 'dark' ? 0x38bdf8 : 0x0369a1,
        transparent: true,
        opacity: 0.25,
      });
      disposables.push(satGeo, pulseGeo, pulseMat, conduitMat);

      const pathways: Array<{
        curve: InstanceType<typeof THREE.QuadraticBezierCurve3>;
        pulse: InstanceType<typeof THREE.Mesh>;
        offset: number;
      }> = [];
      const satellites: Array<InstanceType<typeof THREE.Mesh>> = [];

      nodeOffsets.forEach((pt, idx) => {
        const sat = new THREE.Mesh(satGeo, idx % 2 === 0 ? metalMat : pulseMat);
        sat.position.set(pt[0], pt[1], pt[2]);
        monolith.add(sat);
        satellites.push(sat);

        const mid = new THREE.Vector3(
          pt[0] * 0.45,
          pt[1] * 0.55 + (idx % 2 === 0 ? 0.5 : -0.5),
          pt[2] * 0.5 + 0.35
        );
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, 0, 0),
          mid,
          new THREE.Vector3(pt[0], pt[1], pt[2])
        );
        const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(12));
        monolith.add(new THREE.Line(lineGeo, conduitMat));
        disposables.push(lineGeo);

        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        monolith.add(pulse);
        pathways.push({ curve, pulse, offset: idx * 0.17 });
      });

      // Receding Coordinate Markers (Desktop subtle depth grid)
      let instanced: InstanceType<typeof THREE.InstancedMesh> | null = null;
      const markerMat = new THREE.MeshBasicMaterial({
        color: themeRef.current === 'dark' ? 0x64748b : 0x94a3b8,
        transparent: true,
        opacity: 0.3,
      });
      if (!isMobile) {
        const markerCount = 72;
        const markerGeo = new THREE.BoxGeometry(0.038, 0.038, 0.038);
        instanced = new THREE.InstancedMesh(markerGeo, markerMat, markerCount);
        const dummy = new THREE.Object3D();
        for (let i = 0; i < markerCount; i++) {
          const angle = i * 2.39996;
          const radius = 3.2 + (i % 7) * 1.15;
          dummy.position.set(
            Math.cos(angle) * radius,
            Math.sin(i * 0.7) * 3.8,
            -3.5 - (i % 10) * 1.4
          );
          dummy.rotation.set(i * 0.2, i * 0.3, 0);
          dummy.updateMatrix();
          instanced.setMatrixAt(i, dummy.matrix);
        }
        scene.add(instanced);
        disposables.push(markerGeo, markerMat);
      } else {
        markerMat.dispose();
      }

      await nextFrame();
      if (disposed) {
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }

      let pointerX = 0;
      let pointerY = 0;
      let scrollProgress = 0;
      let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      let contextLost = false;
      let paused = document.hidden;
      let lastAppliedTheme: ThemeMode | null = null;

      const updateScroll = () => {
        scrollProgress = Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
        const mobNow = window.innerWidth < 768;
        let targetOpacity = mobNow ? 0.36 : 0.92;
        if (scrollProgress > 0.12 && scrollProgress < 0.88) {
          targetOpacity = mobNow ? 0.2 : 0.32;
        }
        setCanvasOpacity(targetOpacity);
      };
      setCanvasOpacity(isMobile ? 0.36 : 0.92);

      const onPointerMove = (e: PointerEvent) => {
        pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
      };

      const onResize = () => {
        setSize();
        cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
      };

      const onVisibility = () => {
        paused = document.hidden;
      };

      const onContextLost = (e: Event) => {
        e.preventDefault();
        contextLost = true;
      };

      const onContextRestored = () => {
        contextLost = false;
      };

      window.addEventListener('scroll', updateScroll, { passive: true });
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      canvas.addEventListener('webglcontextlost', onContextLost);
      canvas.addEventListener('webglcontextrestored', onContextRestored);

      const clock = new THREE.Clock();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (paused || contextLost) return;

        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;

        if (lastAppliedTheme !== themeRef.current) {
          lastAppliedTheme = themeRef.current;
          const isDark = lastAppliedTheme === 'dark';
          uniforms.uAccent.value.set(isDark ? '#38bdf8' : '#0369a1');
          uniforms.uCore.value.set(isDark ? '#1e293b' : '#cbd5e1');
          wireMat.color.setHex(isDark ? 0x38bdf8 : 0x0369a1);
          conduitMat.color.setHex(isDark ? 0x38bdf8 : 0x0369a1);
          (metalMat as { color: InstanceType<typeof THREE.Color> }).color.setHex(
            isDark ? (isMobile ? 0x94a3b8 : 0xcbd5e1) : 0x334155
          );
          markerMat.color.setHex(isDark ? 0x64748b : 0x94a3b8);
        }

        const mob = window.innerWidth < 768;
        const targetX = mob
          ? 0.55 + Math.sin(scrollProgress * Math.PI * 2) * 0.35
          : 2.2 - Math.sin(scrollProgress * Math.PI * 2.0) * 2.4;
        const targetY = mob ? -0.55 : Math.sin(scrollProgress * Math.PI * 3) * 0.35;
        const targetZ = 7.4 + Math.sin(scrollProgress * Math.PI) * 2.0;

        monolith.position.x = THREE.MathUtils.lerp(
          monolith.position.x,
          targetX + pointerX * 0.2,
          0.05
        );
        monolith.position.y = THREE.MathUtils.lerp(
          monolith.position.y,
          targetY + pointerY * 0.14,
          0.05
        );
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerX * 0.18, 0.04);
        camera.lookAt(monolith.position.x * 0.25, 0, 0);

        monolith.rotation.y = t * 0.12 + scrollProgress * Math.PI * 1.4 + pointerX * 0.14;
        coreMesh.rotation.y = -t * 0.22;
        wireMesh.rotation.x = t * 0.16;
        g1.rotation.z += 0.004;
        g2.rotation.y -= 0.003;
        if (g3) g3.rotation.x += 0.0025;

        satellites.forEach((s, idx) => {
          s.rotation.y += 0.014;
          s.position.y += Math.sin(t * 1.2 + idx) * 0.001;
        });

        pathways.forEach(({ curve, pulse, offset }) => {
          const p = (t * 0.28 + offset) % 1;
          curve.getPoint(p, pulse.position);
        });

        if (instanced) instanced.rotation.z = t * 0.015 + scrollProgress * 0.4;
        renderer.render(scene, camera);
      };

      animate();

      cleanupFn = () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', updateScroll);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVisibility);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        canvas.removeEventListener('webglcontextrestored', onContextRestored);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    }, isMobileBootDelay());

    return () => {
      disposed = true;
      window.clearTimeout(bootTimer);
      cleanupFn?.();
    };
  }, [webglSupported, reducedMotion, active]);

  if (!webglSupported || reducedMotion || !active) {
    return <StaticUniverseBackdrop theme={theme} />;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity: canvasOpacity, transition: 'opacity 320ms ease' }}
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-screen"
    />
  );
}

function isMobileBootDelay(): number {
  if (typeof window === 'undefined') return 50;
  return window.innerWidth < 768 ? 1200 : 40;
}
