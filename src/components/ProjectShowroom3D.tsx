'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import { PROJECTS } from '@/data/portfolio';
import { disposeRendererSafely, getQualityPreset } from '@/lib/webgl';
import { usePortfolioPrefs, type ThemeMode } from './ThemeProvider';

/**
 * Environment 03 Three.js Canvas — Suspended 3D Project Showroom
 * Directly recreates Reference Image 2 Bottom ("Floating 3D project exhibition"):
 * Dark reflective showroom grid floor, 5 illuminated projection floor pads,
 * vertical volumetric light cones, and 5 suspended beveled Blender glass displays
 * displaying actual project screenshots. Clicking any exhibit in 3D or via tabs
 * smoothly moves it forward and dollies the showroom camera to focus on it.
 */
export default function ProjectShowroom3D({
  selectedProjectId,
  onSelectProject,
  theme,
}: {
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
  theme: ThemeMode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { resolvedQuality } = usePortfolioPrefs();
  const selectedRef = useRef(selectedProjectId);
  const onSelectRef = useRef(onSelectProject);

  useEffect(() => {
    selectedRef.current = selectedProjectId;
  }, [selectedProjectId]);

  useEffect(() => {
    onSelectRef.current = onSelectProject;
  }, [onSelectProject]);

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
        const w = container.clientWidth || 960;
        const h = container.clientHeight || 360;
        const isDark = theme === 'dark';

        let renderer: ThreeNS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: preset.antialias,
            alpha: true,
            powerPreference: 'high-performance',
          });
        } catch {
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
        renderer.setSize(w, h);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(isDark ? 0x030712 : 0xf1f6fb, 0.042);
        scene.add(new THREE.HemisphereLight(0x78e8ff, 0x071526, isDark ? 1.15 : 0.95));

        const camera = new THREE.PerspectiveCamera(44, w / Math.max(1, h), 0.1, 70);
        camera.position.set(0, 1.15, 8.6);

        scene.add(new THREE.DirectionalLight(0xffffff, 1.35).translateX(3).translateY(6).translateZ(5));
        scene.add(new THREE.PointLight(0x00e5ff, 4.2, 22).translateY(-1.2).translateZ(2));

        // Reflective Architectural Showroom Floor Grid
        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(28, 18),
          new THREE.MeshStandardMaterial({
            color: isDark ? 0x050d1c : 0xe2edf8,
            metalness: 0.85,
            roughness: 0.2,
          })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -1.75;
        scene.add(floor);

        const grid = new THREE.GridHelper(
          28,
          28,
          isDark ? 0x00e5ff : 0x0284c7,
          isDark ? 0x0d213a : 0xcbd5e1
        );
        grid.position.y = -1.73;
        const gMats = Array.isArray(grid.material) ? grid.material : [grid.material];
        gMats.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.25;
        });
        scene.add(grid);

        const exhibits: Array<{
          id: string;
          group: ThreeNS.Group;
          hitMesh: ThreeNS.Mesh;
          rimMat: ThreeNS.MeshBasicMaterial;
          baseX: number;
          baseZ: number;
        }> = [];
        const textures: ThreeNS.Texture[] = [];
        const texLoader = new THREE.TextureLoader();

        const loader = new GLTFLoader();
        loader.load('/models/hero-chamber.glb', (gltf) => {
          if (disposed) return;

          const pickGeo = (name: string) => {
            const o = gltf.scene.getObjectByName(name) as ThreeNS.Mesh | undefined;
            return o?.geometry ? o.geometry.clone() : undefined;
          };
          const podGeo = pickGeo('ProjectGlassPod') ?? new THREE.BoxGeometry(2.48, 2.58, 0.22);
          const podRimGeo = pickGeo('ProjectGlassRim');

          // Arrange 5 exhibits in an architectural panoramic crescent arc inside the showroom
          PROJECTS.forEach((proj, idx) => {
            const spreadIdx = idx - 2; // -2, -1, 0, +1, +2
            const baseX = spreadIdx * 2.55;
            const baseZ = -Math.abs(spreadIdx) * 0.85;
            const colorHex = new THREE.Color(proj.exhibition.accent).getHex();

            // Illuminated Floor Projection Pad + Data Conduit Spine
            const padRing = new THREE.Mesh(
              new THREE.RingGeometry(0.65, 0.86, 32),
              new THREE.MeshBasicMaterial({
                color: colorHex,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.7,
              })
            );
            padRing.rotation.x = -Math.PI / 2;
            padRing.position.set(baseX, -1.7, baseZ);
            scene.add(padRing);

            const g = new THREE.Group();
            g.position.set(baseX, 0.05, baseZ);
            g.rotation.y = -spreadIdx * 0.14;

            const body = new THREE.Mesh(
              podGeo,
              new THREE.MeshPhysicalMaterial({
                color: 0x071526,
                roughness: 0.16,
                transmission: 0.58,
                thickness: 0.5,
                transparent: true,
                opacity: 0.84,
              })
            );
            body.scale.set(0.88, 0.68, 0.8);
            g.add(body);

            const rimMat = new THREE.MeshBasicMaterial({
              color: colorHex,
              transparent: true,
              opacity: 0.85,
            });
            if (podRimGeo) {
              const rim = new THREE.Mesh(podRimGeo, rimMat);
              rim.scale.set(0.88, 0.68, 0.8);
              rim.position.z = 0.08;
              g.add(rim);
            }

            const sTex = texLoader.load(proj.screenshots[0].src);
            sTex.colorSpace = THREE.SRGBColorSpace;
            textures.push(sTex);
            const screen = new THREE.Mesh(
              new THREE.PlaneGeometry(1.98, 1.15),
              new THREE.MeshBasicMaterial({ map: sTex, transparent: true, opacity: 0.96 })
            );
            screen.position.set(0, 0.06, 0.11);
            g.add(screen);

            scene.add(g);
            exhibits.push({ id: proj.id, group: g, hitMesh: body, rimMat, baseX, baseZ });
          });
        });

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        const handleClick = (e: MouseEvent) => {
          const rect = renderer.domElement.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(
            exhibits.map((ex) => ex.hitMesh),
            false
          );
          if (hits.length > 0) {
            const match = exhibits.find((ex) => ex.hitMesh === hits[0].object);
            if (match) onSelectRef.current(match.id);
          }
        };
        renderer.domElement.addEventListener('click', handleClick);

        const ro = new ResizeObserver(() => {
          if (!hostRef.current) return;
          const nw = hostRef.current.clientWidth || 960;
          const nh = hostRef.current.clientHeight || 360;
          camera.aspect = nw / Math.max(1, nh);
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        ro.observe(container);

        let camTargetX = 0;
        const startMs = performance.now();

        let lastFrameMs = 0;
        const animate = () => {
          if (disposed || !booted) return;
          rafId = requestAnimationFrame(animate);
          const now = performance.now();
          if (!inView || now - lastFrameMs < preset.frameIntervalMs) return;
          lastFrameMs = now;

          const t = (performance.now() - startMs) * 0.001;
          const activeEx = exhibits.find((e) => e.id === selectedRef.current);
          const tx = activeEx ? activeEx.baseX * 0.55 : 0;
          camTargetX += (tx - camTargetX) * 0.07;
          camera.position.set(camTargetX, 1.05, 8.6);
          camera.lookAt(camTargetX * 0.85, -0.1, 0);

          exhibits.forEach((ex, idx) => {
            const isSel = ex.id === selectedRef.current;
            const targetZ = isSel ? ex.baseZ + 1.55 : ex.baseZ - 0.3;
            const targetY = (isSel ? 0.25 : -0.05) + Math.sin(t * 1.15 + idx) * 0.04;
            const targetScale = isSel ? 1.18 : 0.92;

            ex.group.position.z += (targetZ - ex.group.position.z) * 0.09;
            ex.group.position.y += (targetY - ex.group.position.y) * 0.09;
            const nextScale = ex.group.scale.x + (targetScale - ex.group.scale.x) * 0.09;
            ex.group.scale.setScalar(nextScale);
            ex.rimMat.opacity = isSel ? 1.0 : 0.45;
          });

          renderer.render(scene, camera);
        };
        animate();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          ro.disconnect();
          renderer.domElement.removeEventListener('click', handleClick);
          textures.forEach((tx) => tx.dispose());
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
  }, [theme, resolvedQuality]);

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label="Interactive 3D Holographic Project Exhibition Showroom"
      className="h-[300px] w-full cursor-pointer sm:h-[360px]"
    />
  );
}
