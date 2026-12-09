'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import { disposeRendererSafely, getQualityPreset } from '@/lib/webgl';
import { usePortfolioPrefs, type ThemeMode } from './ThemeProvider';

export interface CorridorMilestoneSpec {
  id: string;
  label: string;
  period: string;
  zDepth: number;
  side: -1 | 1;
  color: number;
}

function createWallMilestoneTexture(THREE: typeof ThreeNS, spec: CorridorMilestoneSpec) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 300;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(6, 18, 36, 0.92)';
  ctx.fillRect(0, 0, 256, 300);

  const hex = `#${spec.color.toString(16).padStart(6, '0')}`;
  ctx.strokeStyle = hex;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 292);

  ctx.fillStyle = hex;
  ctx.font = '700 20px ui-monospace, monospace';
  ctx.fillText(spec.period, 22, 54);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 22px system-ui, sans-serif';
  const parts = spec.label.split('·');
  ctx.fillText((parts[0] ?? '').trim().slice(0, 18), 22, 118);
  if (parts[1]) {
    ctx.fillStyle = '#78e8ff';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText(parts[1].trim().slice(0, 22), 22, 158);
  }

  ctx.fillStyle = 'rgba(120,232,255,0.22)';
  ctx.fillRect(22, 228, 212, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Environment 06 Three.js Canvas — Holographic Journey Architectural Corridor
 * Uses Blender corridor-bay.glb sculpted portal arches and glass display monoliths,
 * metallic dark reflective floor with dual cyan luminous light rails, starry ceiling,
 * and camera dolly focusing smoothly on each educational & internship milestone.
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
  const { resolvedQuality } = usePortfolioPrefs();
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
    let teardownTimer: ReturnType<typeof setTimeout> | undefined;
    let cleanup: (() => void) | undefined;
    const preset = getQualityPreset(resolvedQuality);

    const bootWebGL = () => {
      if (booted || disposed) return;
      booted = true;
      Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
      ]).then(([THREE, { GLTFLoader }]) => {
        if (disposed || !hostRef.current) return;
        const w = container.clientWidth || 720;
        const h = container.clientHeight || 310;
        const isDark = theme === 'dark';

        let renderer: ThreeNS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: preset.antialias, alpha: true, powerPreference: 'high-performance' });
        } catch {
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
        renderer.setSize(w, h);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(isDark ? 0x030712 : 0xf1f6fb, 0.052);
        scene.add(new THREE.HemisphereLight(0x78e8ff, 0x071526, isDark ? 1.15 : 0.95));

        const camera = new THREE.PerspectiveCamera(54, w / Math.max(1, h), 0.1, 60);
        camera.position.set(0, 0.35, 3.6);

        scene.add(new THREE.DirectionalLight(0xffffff, 1.6).translateY(5).translateZ(4));
        scene.add(new THREE.PointLight(0x00e5ff, 3.5, 22).translateZ(-4));

        // Metallic Reflective Corridor Floor
        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(12, 32),
          new THREE.MeshStandardMaterial({
            color: isDark ? 0x060f1e : 0xe2edf8,
            metalness: 0.9,
            roughness: 0.18,
          })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.position.set(0, -1.35, -8);
        scene.add(floor);

        // Luminous Dual Floor Perspective Tracks
        const railGeo = new THREE.BoxGeometry(0.06, 0.02, 26);
        const railMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.72 });
        [-0.75, 0.75].forEach((rx) => {
          const r = new THREE.Mesh(railGeo, railMat);
          r.position.set(rx, -1.33, -7.5);
          scene.add(r);
        });

        // Laboratory Architectural Ceiling Light Strips along Corridor Axis
        const ceilingStripGeo = new THREE.BoxGeometry(2.8, 0.04, 0.14);
        const ceilingStripMat = new THREE.MeshBasicMaterial({
          color: isDark ? 0x78e8ff : 0x0284c7,
          transparent: true,
          opacity: isDark ? 0.42 : 0.25,
        });
        for (let z = 1; z >= -14; z -= 2.5) {
          const strip = new THREE.Mesh(ceilingStripGeo, ceilingStripMat);
          strip.position.set(0, 2.25, z);
          scene.add(strip);
        }

        const monoliths: Array<{
          id: string;
          zDepth: number;
          side: -1 | 1;
          group: ThreeNS.Group;
          mat: ThreeNS.MeshPhysicalMaterial;
          edgeMat: ThreeNS.MeshBasicMaterial;
        }> = [];
        const textures: ThreeNS.Texture[] = [];

        const loader = new GLTFLoader();
        loader.load('/models/corridor-bay.glb', (gltf) => {
          if (disposed) return;
          const pickGeo = (name: string) => {
            const o = gltf.scene.getObjectByName(name) as ThreeNS.Mesh | undefined;
            return o?.geometry ? o.geometry.clone() : undefined;
          };

          const archGeo = pickGeo('CorridorArchRib');
          const panelGeo = pickGeo('CorridorDisplayPanel') ?? new THREE.BoxGeometry(1.85, 2.15, 0.07);
          const rimGeo = pickGeo('CorridorDisplayRim');

          // Repeat sculpted Blender Corridor Portal Arches
          if (archGeo) {
            const archMat = new THREE.MeshStandardMaterial({
              color: isDark ? 0x0d213d : 0x3b82f6,
              emissive: 0x00e5ff,
              emissiveIntensity: 0.35,
              metalness: 0.75,
              roughness: 0.25,
            });
            for (let i = 0; i < 7; i++) {
              const a = new THREE.Mesh(archGeo, archMat);
              a.position.set(0, 0, 1.0 - i * 2.8);
              scene.add(a);
            }
          }

          milestones.forEach((mSpec) => {
            const g = new THREE.Group();
            g.position.set(mSpec.side * 2.1, 0.15, mSpec.zDepth);
            g.rotation.y = mSpec.side * -0.35;

            const mat = new THREE.MeshPhysicalMaterial({
              color: isDark ? 0x071526 : 0xe2edf8,
              roughness: 0.16,
              transmission: 0.62,
              thickness: 0.4,
              transparent: true,
              opacity: 0.85,
            });
            g.add(new THREE.Mesh(panelGeo, mat));

            const edgeMat = new THREE.MeshBasicMaterial({
              color: mSpec.color,
              transparent: true,
              opacity: 0.82,
            });
            if (rimGeo) g.add(new THREE.Mesh(rimGeo, edgeMat));

            const tex = createWallMilestoneTexture(THREE, mSpec);
            textures.push(tex);
            const face = new THREE.Mesh(
              new THREE.PlaneGeometry(1.68, 1.98),
              new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.94, side: THREE.DoubleSide })
            );
            face.position.z = 0.05;
            g.add(face);

            scene.add(g);
            monoliths.push({ id: mSpec.id, zDepth: mSpec.zDepth, side: mSpec.side, group: g, mat, edgeMat });
          });
        });

        const ro = new ResizeObserver(() => {
          if (!hostRef.current) return;
          const nw = hostRef.current.clientWidth || 720;
          const nh = hostRef.current.clientHeight || 310;
          camera.aspect = nw / Math.max(1, nh);
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        ro.observe(container);

        let camZ = 3.6;
        let camX = 0;
        let lastFrameMs = 0;
        const startMs = performance.now();

        const animate = () => {
          if (disposed || !booted) return;
          rafId = requestAnimationFrame(animate);
          const now = performance.now();
          if (!inView || now - lastFrameMs < preset.frameIntervalMs) return;
          lastFrameMs = now;
          const t = (now - startMs) * 0.001;

          const targetM = monoliths.find((m) => m.id === selectedRef.current) ?? monoliths[0];
          const targetZ = (targetM?.zDepth ?? -2) + 4.4;
          const targetX = (targetM?.side ?? 1) * 0.35;

          camZ += (targetZ - camZ) * 0.065;
          camX += (targetX - camX) * 0.065;
          camera.position.set(camX, 0.35 + Math.sin(t * 0.6) * 0.04, camZ);
          camera.lookAt(camX * 0.4, 0.15, targetZ - 6.0);

          monoliths.forEach((m, idx) => {
            const isActive = m.id === selectedRef.current;
            m.edgeMat.opacity = isActive ? 1.0 : 0.42;
            m.group.position.y = 0.15 + Math.sin(t * 1.1 + idx) * 0.035;
          });

          renderer.render(scene, camera);
        };
        animate();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          ro.disconnect();
          textures.forEach((tx) => tx.dispose());
          ceilingStripGeo.dispose();
          ceilingStripMat.dispose();
          disposeRendererSafely(renderer);
        };
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (teardownTimer) {
            clearTimeout(teardownTimer);
            teardownTimer = undefined;
          }
          bootWebGL();
        } else if (booted) {
          teardownTimer = setTimeout(() => {
            if (!inView && !disposed) {
              cleanup?.();
              cleanup = undefined;
              booted = false;
            }
          }, 600);
        }
      },
      { rootMargin: '140px' }
    );
    io.observe(container);

    return () => {
      disposed = true;
      if (teardownTimer) clearTimeout(teardownTimer);
      io.disconnect();
      cleanup?.();
    };
  }, [milestones, theme, resolvedQuality]);

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label="Interactive 3D Holographic Education and Experience Corridor"
      className="h-[260px] w-full sm:h-[320px]"
    />
  );
}
