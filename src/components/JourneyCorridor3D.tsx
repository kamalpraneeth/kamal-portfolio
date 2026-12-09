'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import type { ThemeMode } from './ThemeProvider';
import { createHoloGlassShaderMaterial, createHoloStudioEnv } from '@/lib/hologramMaterials';

export interface CorridorMilestoneSpec {
  id: string;
  label: string;
  period: string;
  zDepth: number;
  side: -1 | 1;
  color: number;
}

/**
 * Environment 06 Three.js Canvas — Futuristic Architectural Holographic Journey Corridor
 * Recreates Reference Image 4 (top): 1-point perspective architectural tunnel with ceiling
 * light strips, reflective obsidian metallic floor, illuminated cyan/violet milestone monoliths,
 * and smooth camera dolly focus when the visitor selects any educational or internship milestone.
 */
export default function JourneyCorridor3D({
  milestones,
  selectedId,
  theme,
}: {
  milestones: readonly CorridorMilestoneSpec[];
  selectedId: string;
  theme: ThemeMode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selectedId);

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;
    let disposed = false;
    let rafId = 0;
    let inView = false;
    let booted = false;
    let cleanup: (() => void) | undefined;

    const bootWebGL = () => {
      if (booted || disposed) return;
      booted = true;
      import('three').then((THREE) => {
      if (disposed || !hostRef.current) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 300;
      const isDark = theme === 'dark';

      let renderer: ThreeNS.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const env = createHoloStudioEnv(THREE, isDark);
      scene.environment = env;
      scene.fog = new THREE.FogExp2(isDark ? 0x030712 : 0xf1f6fb, 0.055);

      const camera = new THREE.PerspectiveCamera(54, w / Math.max(1, h), 0.1, 60);
      camera.position.set(0, 0.35, 3.6);

      scene.add(new THREE.DirectionalLight(0xffffff, 1.6).translateY(5).translateZ(4));

      // Architectural Floor & Reflective Pathway Guides
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 30),
        new THREE.MeshStandardMaterial({
          color: isDark ? 0x071526 : 0xe2edf8,
          metalness: 0.88,
          roughness: 0.22,
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -1.3, -8);
      scene.add(floor);

      const grid = new THREE.GridHelper(28, 28, 0x00e5ff, isDark ? 0x102848 : 0x94a3b8);
      grid.position.set(0, -1.28, -8);
      const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
      gridMats.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.26;
      });
      scene.add(grid);

      // Perspective Architectural Ribs & Ceiling Illumination Strips
      const ribMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x00e5ff : 0x0284c7,
        transparent: true,
        opacity: 0.42,
      });
      for (let i = 0; i < 8; i++) {
        const z = 1.5 - i * 2.75;
        const ceilingBar = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.04, 0.08), ribMat);
        ceilingBar.position.set(0, 2.05, z);
        scene.add(ceilingBar);

        const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.35, 0.08), ribMat);
        leftPillar.position.set(-2.8, 0.38, z);
        scene.add(leftPillar);

        const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.35, 0.08), ribMat);
        rightPillar.position.set(2.8, 0.38, z);
        scene.add(rightPillar);
      }

      // Milestone Holographic Glass Monoliths lining the Corridor
      const monoliths: Array<{
        id: string;
        zDepth: number;
        side: -1 | 1;
        group: ThreeNS.Group;
        mat: ReturnType<typeof createHoloGlassShaderMaterial>;
        edgeMat: ThreeNS.LineBasicMaterial;
      }> = [];

      milestones.forEach((mSpec) => {
        const g = new THREE.Group();
        g.position.set(mSpec.side * 1.9, 0.15, mSpec.zDepth);
        g.rotation.y = mSpec.side * -0.32;

        const mat = createHoloGlassShaderMaterial(THREE, {
          primaryColor: isDark ? 0x071526 : 0xe2edf8,
          edgeColor: mSpec.color,
          opacity: isDark ? 0.26 : 0.2,
          scanIntensity: 0.18,
        });
        const panel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.95, 0.06), mat);
        g.add(panel);

        const edgeMat = new THREE.LineBasicMaterial({
          color: mSpec.color,
          transparent: true,
          opacity: 0.78,
        });
        g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.75, 1.95, 0.06)), edgeMat));

        scene.add(g);
        monoliths.push({ id: mSpec.id, zDepth: mSpec.zDepth, side: mSpec.side, group: g, mat, edgeMat });
      });

      const ro = new ResizeObserver(() => {
        if (!hostRef.current) return;
        const nw = hostRef.current.clientWidth || 720;
        const nh = hostRef.current.clientHeight || 300;
        camera.aspect = nw / Math.max(1, nh);
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      });
      ro.observe(container);

      let camZ = 3.6;
      let camX = 0;
      const startMs = performance.now();

      const animate = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        if (!inView) return;
        const t = (performance.now() - startMs) * 0.001;

        const targetM = monoliths.find((m) => m.id === selectedRef.current) ?? monoliths[0];
        const targetZ = (targetM?.zDepth ?? -1) + 4.35;
        const targetX = (targetM?.side ?? 1) * 0.42;

        camZ += (targetZ - camZ) * 0.065;
        camX += (targetX - camX) * 0.065;
        camera.position.set(camX, 0.35 + Math.sin(t * 0.6) * 0.05, camZ);
        camera.lookAt(camX * 0.4, 0.15, targetZ - 6.0);

        monoliths.forEach((m, idx) => {
          const isActive = m.id === selectedRef.current;
          m.mat.uniforms.uTime.value = t + idx;
          m.mat.uniforms.uOpacity.value = isActive ? 0.52 : 0.2;
          m.edgeMat.opacity = isActive ? 1.0 : 0.4;
          m.group.position.y = 0.15 + Math.sin(t * 1.1 + idx) * 0.04;
        });

        renderer.render(scene, camera);
      };

      animate();

      cleanup = () => {
        cancelAnimationFrame(rafId);
        io.disconnect();
        ro.disconnect();
        monoliths.forEach((m) => m.mat.dispose());
        ribMat.dispose();
        env.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      };
    });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (entry.isIntersecting) {
          bootWebGL();
        }
      },
      { rootMargin: '220px' }
    );
    io.observe(container);

    return () => {
      disposed = true;
      io.disconnect();
      cleanup?.();
    };
  }, [milestones, theme]);

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label="Interactive 3D Holographic Education and Experience Corridor"
      className="h-[250px] w-full sm:h-[310px]"
    />
  );
}
