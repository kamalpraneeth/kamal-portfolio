'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import { SKILL_NETWORK_DOMAINS } from '@/data/portfolio';
import { disposeRendererSafely, getQualityPreset } from '@/lib/webgl';
import { usePortfolioPrefs, type ThemeMode } from './ThemeProvider';

function makeNodeLabelTexture(THREE: typeof ThreeNS, label: string, selected: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 58;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = selected ? '#071526' : 'rgba(3, 7, 18, 0.92)';
  ctx.strokeStyle = selected ? '#00e5ff' : 'rgba(120, 232, 255, 0.42)';
  ctx.lineWidth = selected ? 3 : 1.5;
  ctx.fillRect(3, 3, 354, 52);
  ctx.strokeRect(3, 3, 354, 52);

  ctx.fillStyle = selected ? '#00e5ff' : '#e2edf8';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const shortText =
    label.length > 30
      ? label.replace('Artificial Intelligence & ', 'AI & ').replace('Business Intelligence', 'BI')
      : label;
  ctx.fillText(shortText.slice(0, 32), 180, 30);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Environment 04 Three.js Canvas — Spatial Holographic Technical Knowledge Network
 * Recreates Reference Image 3 Top: interconnected translucent technology nodes orbiting
 * the BKP engineering hub inside a deep holographic glass console with animated knowledge pathways.
 */
export default function SkillsNetwork3D({
  selectedDomainId,
  onSelectDomain,
  theme,
}: {
  selectedDomainId: string;
  onSelectDomain: (id: string) => void;
  theme: ThemeMode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { resolvedQuality } = usePortfolioPrefs();
  const selectedRef = useRef(selectedDomainId);
  const onSelectRef = useRef(onSelectDomain);

  useEffect(() => {
    selectedRef.current = selectedDomainId;
  }, [selectedDomainId]);

  useEffect(() => {
    onSelectRef.current = onSelectDomain;
  }, [onSelectDomain]);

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
      import('three').then((THREE) => {
        if (disposed || !hostRef.current) return;
        const w = container.clientWidth || 560;
        const h = container.clientHeight || 360;
        const isDark = theme === 'dark';

        let renderer: ThreeNS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({ antialias: preset.antialias, alpha: true, powerPreference: 'high-performance' });
        } catch {
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
        renderer.setSize(w, h);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, w / Math.max(1, h), 0.1, 60);
        camera.position.set(0, 0.05, w < 500 ? 11.4 : 9.4);
        camera.lookAt(0, 0, 0);

        scene.add(new THREE.DirectionalLight(0xffffff, 1.4).translateX(3).translateY(5).translateZ(5));
        scene.add(new THREE.PointLight(0x00e5ff, 3.5, 16));

        const netGroup = new THREE.Group();
        scene.add(netGroup);

        // Panoramic Frame Corners (echoing Reference 3 Top HUD frame)
        const framePts = [
          new THREE.Vector3(-4.7, -2.5, -0.5),
          new THREE.Vector3(4.7, -2.5, -0.5),
          new THREE.Vector3(4.7, 2.5, -0.5),
          new THREE.Vector3(-4.7, 2.5, -0.5),
          new THREE.Vector3(-4.7, -2.5, -0.5),
        ];
        const frameLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(framePts),
          new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.22 })
        );
        netGroup.add(frameLine);

        // Central Holographic Core Gem (non-spherical crystalline octahedron inside glow ring)
        const coreMesh = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.5, 0),
          new THREE.MeshStandardMaterial({
            color: 0x00e5ff,
            emissive: 0x00e5ff,
            emissiveIntensity: 0.55,
            metalness: 0.7,
            roughness: 0.2,
            transparent: true,
            opacity: 0.85,
          })
        );
        netGroup.add(coreMesh);

        const domainNodes: Array<{
          id: string;
          group: ThreeNS.Group;
          hitMesh: ThreeNS.Mesh;
          lineMat: ThreeNS.LineBasicMaterial;
          pulse: ThreeNS.Mesh;
          pos: ThreeNS.Vector3;
          offset: number;
        }> = [];
        const textures: ThreeNS.Texture[] = [];

        const pulseGeo = new THREE.SphereGeometry(0.06, 8, 8);
        const coreOrigin = new THREE.Vector3(0, 0, 0);

        // Panoramic X-Y Radial Tree Layout across 10 Verified Domains (zero label collision)
        const radialSlots: Array<[number, number, number]> = [
          [-3.55, 1.78, 0.14],
          [0.0, 2.15, 0.25],
          [3.55, 1.78, 0.14],
          [-3.85, 0.58, 0.2],
          [3.85, 0.58, 0.2],
          [-3.85, -0.68, 0.2],
          [3.85, -0.68, 0.2],
          [-3.25, -1.88, 0.12],
          [0.0, -2.15, 0.25],
          [3.25, -1.88, 0.12],
        ];

        SKILL_NETWORK_DOMAINS.forEach((dom, idx) => {
          const [px, py, pz] = radialSlots[idx] ?? [Math.cos(idx) * 3.2, Math.sin(idx) * 1.8, 0];
          const pos = new THREE.Vector3(px, py, pz);
          const colHex = new THREE.Color(dom.color).getHex();

          const g = new THREE.Group();
          g.position.copy(pos);

          const hitMesh = new THREE.Mesh(
            new THREE.BoxGeometry(0.38, 0.38, 0.38),
            new THREE.MeshStandardMaterial({
              color: colHex,
              emissive: colHex,
              emissiveIntensity: 0.4,
              metalness: 0.65,
              roughness: 0.22,
              transparent: true,
              opacity: 0.88,
            })
          );
          g.add(hitMesh);

          const tex = makeNodeLabelTexture(THREE, dom.name, dom.id === selectedRef.current);
          textures.push(tex);
          const sprite = new THREE.Mesh(
            new THREE.PlaneGeometry(2.15, 0.34),
            new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
          );
          sprite.position.y = 0.42;
          g.add(sprite);

          netGroup.add(g);

          const lineGeo = new THREE.BufferGeometry().setFromPoints([coreOrigin, pos]);
          const lineMat = new THREE.LineBasicMaterial({
            color: colHex,
            transparent: true,
            opacity: isDark ? 0.42 : 0.35,
          });
          netGroup.add(new THREE.Line(lineGeo, lineMat));

          const pulse = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: colHex }));
          netGroup.add(pulse);

          domainNodes.push({
            id: dom.id,
            group: g,
            hitMesh,
            lineMat,
            pulse,
            pos,
            offset: (idx * 0.17) % 1,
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
            domainNodes.map((n) => n.hitMesh),
            false
          );
          if (hits.length > 0) {
            const match = domainNodes.find((n) => n.hitMesh === hits[0].object);
            if (match) onSelectRef.current(match.id);
          }
        };
        renderer.domElement.addEventListener('click', handleClick);

        const ro = new ResizeObserver(() => {
          if (!hostRef.current) return;
          const nw = hostRef.current.clientWidth || 560;
          const nh = hostRef.current.clientHeight || 360;
          camera.aspect = nw / Math.max(1, nh);
          camera.position.z = nw < 500 ? 11.4 : 9.4;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        ro.observe(container);

        const startMs = performance.now();
        let lastFrameMs = 0;
        const animate = () => {
          if (disposed || !booted) return;
          rafId = requestAnimationFrame(animate);
          const now = performance.now();
          if (!inView || now - lastFrameMs < preset.frameIntervalMs) return;
          lastFrameMs = now;

          const t = (now - startMs) * 0.001;
          coreMesh.rotation.y = t * 0.55;
          netGroup.rotation.y = Math.sin(t * 0.16) * 0.11;

          domainNodes.forEach((n, idx) => {
            const isSel = n.id === selectedRef.current;
            n.hitMesh.rotation.y = t * (isSel ? 1.2 : 0.45) + idx;
            const s = isSel ? 1.32 : 0.95;
            n.hitMesh.scale.setScalar(s);
            n.lineMat.opacity = isSel ? 0.98 : 0.32;
            const u = (t * 0.45 + n.offset) % 1;
            n.pulse.position.lerpVectors(coreOrigin, n.pos, u);
            n.pulse.scale.setScalar(isSel ? 1.45 : 0.85);
          });

          renderer.render(scene, camera);
        };
        animate();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          ro.disconnect();
          renderer.domElement.removeEventListener('click', handleClick);
          textures.forEach((tx) => tx.dispose());
          pulseGeo.dispose();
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
      aria-label="Interactive 3D Technical Knowledge Network"
      className="h-[310px] w-full cursor-pointer sm:h-[360px]"
    />
  );
}
