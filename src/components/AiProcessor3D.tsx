'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import { AI_PROCESSOR_LAYERS } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';
import { createHoloGlassShaderMaterial, createHoloStudioEnv } from '@/lib/hologramMaterials';

/**
 * Environment 02 Three.js Canvas — Exploded Layered Holographic AI Processor & Projection Pedestal
 * Recreates Reference Image 2 (left + center): hexagonal graphite laboratory deck,
 * upward cyan projection beam, 6 suspended holographic processor wafers, and rising data pulses.
 */
export default function AiProcessor3D({
  activeLayerIdx,
  expanded,
  paused,
  theme,
}: {
  activeLayerIdx: number;
  expanded: boolean;
  paused: boolean;
  theme: ThemeMode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ activeLayerIdx, expanded, paused });

  useEffect(() => {
    stateRef.current = { activeLayerIdx, expanded, paused };
  }, [activeLayerIdx, expanded, paused]);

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
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      const isDark = theme === 'dark';

      let renderer: ThreeNS.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
      renderer.setSize(w, h);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const envTex = createHoloStudioEnv(THREE, isDark);
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(44, w / Math.max(1, h), 0.1, 60);
      camera.position.set(0.3, 1.65, 6.8);
      camera.lookAt(0, 0.25, 0);

      scene.add(new THREE.DirectionalLight(0xffffff, isDark ? 2.0 : 1.5).translateX(4).translateY(6).translateZ(5));
      const beamLight = new THREE.PointLight(0x00e5ff, isDark ? 5.2 : 2.2, 14);
      beamLight.position.set(0, -1.2, 0.8);
      scene.add(beamLight);

      const lab = new THREE.Group();
      scene.add(lab);

      // Laboratory Hexagonal Graphite Projection Deck
      const deckGeo = new THREE.CylinderGeometry(2.05, 2.35, 0.26, 6);
      const deckMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x101820 : 0x1e293b,
        metalness: 0.9,
        roughness: 0.24,
      });
      const deck = new THREE.Mesh(deckGeo, deckMat);
      deck.position.y = -1.85;
      lab.add(deck);

      const emitterMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x00e5ff : 0x0284c7,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      });
      const emitterRing = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.48, 48), emitterMat);
      emitterRing.rotation.x = -Math.PI / 2;
      emitterRing.position.y = -1.7;
      lab.add(emitterRing);

      // Upward Projection Beam Cone
      const beamMat = new THREE.MeshBasicMaterial({
        color: isDark ? 0x00e5ff : 0x0284c7,
        transparent: true,
        opacity: isDark ? 0.085 : 0.06,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.3, 3.85, 32, 1, true), beamMat);
      beam.position.y = 0.22;
      lab.add(beam);

      // 6 Suspended Layered Holographic Circuit Wafers
      const wafers: Array<{
        group: ThreeNS.Group;
        mat: ReturnType<typeof createHoloGlassShaderMaterial>;
        edgeMat: ThreeNS.LineBasicMaterial;
      }> = [];
      const layerCount = AI_PROCESSOR_LAYERS.length;

      AI_PROCESSOR_LAYERS.forEach((layer, idx) => {
        const wg = new THREE.Group();
        wg.rotation.y = Math.PI / 4;
        const size = 2.06 - idx * 0.09;
        const colorHex = new THREE.Color(layer.color).getHex();

        const wMat = createHoloGlassShaderMaterial(THREE, {
          primaryColor: isDark ? 0x071526 : 0xe2edf8,
          edgeColor: colorHex,
          opacity: isDark ? 0.34 : 0.28,
          scanIntensity: 0.22,
        });
        const slab = new THREE.Mesh(new THREE.BoxGeometry(size, 0.06, size), wMat);
        wg.add(slab);

        const edgeMat = new THREE.LineBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.88,
        });
        wg.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(size, 0.06, size)), edgeMat));

        // Inner micro-core dot on wafer
        const core = new THREE.Mesh(
          new THREE.BoxGeometry(size * 0.32, 0.08, size * 0.32),
          new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.38 })
        );
        wg.add(core);

        lab.add(wg);
        wafers.push({ group: wg, mat: wMat, edgeMat });
      });

      // Rising Neural Data Stream Particles
      const ptCount = 160;
      const ptPositions = new Float32Array(ptCount * 3);
      for (let i = 0; i < ptCount; i++) {
        ptPositions[i * 3] = (Math.random() - 0.5) * 1.9;
        ptPositions[i * 3 + 1] = -1.6 + Math.random() * 4.0;
        ptPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.9;
      }
      const ptGeo = new THREE.BufferGeometry();
      ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPositions, 3));
      const ptMat = new THREE.PointsMaterial({
        color: isDark ? 0x78e8ff : 0x0369a1,
        size: 0.048,
        transparent: true,
        opacity: 0.82,
      });
      const cloud = new THREE.Points(ptGeo, ptMat);
      lab.add(cloud);

      const ro = new ResizeObserver(() => {
        if (!hostRef.current) return;
        const nw = hostRef.current.clientWidth || 560;
        const nh = hostRef.current.clientHeight || 420;
        camera.aspect = nw / Math.max(1, nh);
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      });
      ro.observe(container);

      let elapsed = 0;
      let lastMs = performance.now();
      const targetYs = new Float32Array(layerCount);

      const render = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(render);
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastMs) * 0.001);
        lastMs = now;
        if (!inView) return;

        const st = stateRef.current;
        if (!st.paused) {
          elapsed += dt;
        }

        const spacing = st.expanded ? 0.58 : 0.21;
        const baseY = st.expanded ? -1.15 : -0.45;

        wafers.forEach((wItem, idx) => {
          const isHighlighted = idx === st.activeLayerIdx;
          const hoverBob = st.paused ? 0 : Math.sin(elapsed * 1.5 + idx * 0.7) * 0.045;
          const ty = baseY + idx * spacing + hoverBob;
          targetYs[idx] += (ty - targetYs[idx]) * 0.1;

          wItem.group.position.y = targetYs[idx];
          wItem.group.rotation.y = Math.PI / 4 + Math.sin(elapsed * 0.35 + idx * 0.15) * 0.18;
          const s = isHighlighted ? 1.1 : 1.0;
          wItem.group.scale.set(s, 1, s);

          wItem.mat.uniforms.uTime.value = elapsed;
          wItem.mat.uniforms.uOpacity.value = isHighlighted ? 0.58 : 0.25;
          wItem.edgeMat.opacity = isHighlighted ? 1.0 : 0.45;
        });

        // Animate rising data particles upward through processor stack
        if (!st.paused) {
          const posArr = ptGeo.attributes.position as ThreeNS.BufferAttribute;
          for (let i = 0; i < ptCount; i++) {
            let y = posArr.getY(i) + dt * 0.85;
            if (y > 2.35) y = -1.6;
            posArr.setY(i, y);
          }
          posArr.needsUpdate = true;
          cloud.rotation.y = elapsed * 0.22;
        }

        emitterRing.rotation.z = elapsed * 0.2;
        renderer.render(scene, camera);
      };

      render();

      cleanup = () => {
        cancelAnimationFrame(rafId);
        io.disconnect();
        ro.disconnect();
        wafers.forEach((item) => item.mat.dispose());
        ptGeo.dispose();
        ptMat.dispose();
        deckGeo.dispose();
        deckMat.dispose();
        emitterMat.dispose();
        beamMat.dispose();
        envTex.dispose();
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
  }, [theme]);

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label="Interactive 3D Holographic AI Processor Stack"
      className="h-[360px] w-full sm:h-[440px]"
    />
  );
}
