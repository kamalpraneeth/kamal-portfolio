'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import { AI_PROCESSOR_LAYERS } from '@/data/portfolio';
import { disposeRendererSafely, getQualityPreset } from '@/lib/webgl';
import { usePortfolioPrefs, type ThemeMode } from './ThemeProvider';

function createWingHudTexture(THREE: typeof ThreeNS, side: 'left' | 'right', activeLayerName: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.88)';
  ctx.fillRect(0, 0, 256, 320);

  ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, 248, 312);

  ctx.fillStyle = '#00e5ff';
  ctx.font = '700 13px ui-monospace, monospace';
  ctx.fillText(side === 'left' ? 'NEURAL_MATRIX // IN' : 'EVAL_STREAM // OUT', 16, 30);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px system-ui, sans-serif';
  ctx.fillText(activeLayerName.slice(0, 22), 16, 62);

  // Subtle horizontal signal bars (architectural telemetry)
  for (let i = 0; i < 6; i++) {
    const y = 92 + i * 32;
    ctx.fillStyle = 'rgba(120, 232, 255, 0.14)';
    ctx.fillRect(16, y, 224, 14);
    ctx.fillStyle = i % 2 === 0 ? '#00e5ff' : '#8b5cf6';
    ctx.fillRect(16, y, 65 + ((i * 37) % 145), 14);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Environment 02 Three.js Canvas — Holographic AI Intelligence Laboratory
 * Uses Blender ai-lab.glb beveled projection pedestal, emitter collar,
 * 6 stacked beveled crystal-silicon processor wafers, and flanking curved transparent HUD wings.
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
  const { resolvedQuality } = usePortfolioPrefs();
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
        const w = container.clientWidth || 560;
        const h = container.clientHeight || 420;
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
        scene.add(new THREE.HemisphereLight(0x78e8ff, 0x071526, isDark ? 1.25 : 1.0));

        const camera = new THREE.PerspectiveCamera(44, w / Math.max(1, h), 0.1, 60);
        camera.position.set(0.25, 1.55, 7.6);
        camera.lookAt(0, 0.2, 0);

        scene.add(
          new THREE.DirectionalLight(0xffffff, 1.8).translateX(4).translateY(6).translateZ(5)
        );
        const beamLight = new THREE.PointLight(0x00e5ff, 5.2, 16);
        beamLight.position.set(0, -1.0, 1.2);
        scene.add(beamLight);

        const lab = new THREE.Group();
        scene.add(lab);

        const loader = new GLTFLoader();
        const disposables: Array<{ dispose: () => void }> = [];
        const wafers: Array<{
          group: ThreeNS.Group;
          mat: ThreeNS.MeshPhysicalMaterial;
          edgeMat: ThreeNS.LineBasicMaterial;
        }> = [];
        let emitterRing: ThreeNS.Mesh | undefined;

        loader.load('/models/ai-lab.glb', (gltf) => {
          if (disposed) return;

          const pickGeo = (name: string) => {
            const o = gltf.scene.getObjectByName(name) as ThreeNS.Mesh | undefined;
            return o?.geometry ? o.geometry.clone() : undefined;
          };

          const deckGeo = pickGeo('LabBaseDeck') ?? new THREE.CylinderGeometry(2.3, 2.3, 0.22, 6);
          const collarGeo = pickGeo('LabEmitterCollar') ?? new THREE.RingGeometry(1.1, 1.5, 32);
          const waferGeo = pickGeo('LabProcessorWafer') ?? new THREE.BoxGeometry(2.1, 0.07, 2.1);
          const wingGeo = pickGeo('LabHudWing') ?? new THREE.BoxGeometry(1.65, 2.0, 0.06);
          const wingRimGeo = pickGeo('LabHudWingRim');

          // Architectural Graphite Projection Table
          const deck = new THREE.Mesh(
            deckGeo,
            new THREE.MeshStandardMaterial({
              color: isDark ? 0x101820 : 0x1e293b,
              metalness: 0.9,
              roughness: 0.25,
            })
          );
          deck.position.y = -1.95;
          lab.add(deck);

          emitterRing = new THREE.Mesh(
            collarGeo,
            new THREE.MeshStandardMaterial({
              color: 0x00e5ff,
              emissive: 0x00e5ff,
              emissiveIntensity: 1.5,
              metalness: 0.4,
              roughness: 0.2,
            })
          );
          emitterRing.position.y = -1.78;
          lab.add(emitterRing);

          // Volumetric Upward Projection Beam Cone
          const beamMat = new THREE.MeshBasicMaterial({
            color: 0x00e5ff,
            transparent: true,
            opacity: 0.08,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 1.35, 3.9, 32, 1, true), beamMat);
          beam.position.y = 0.15;
          lab.add(beam);

          // 6 Stacked Beveled Processor Wafers (Blender Geometry + Physical Glass)
          AI_PROCESSOR_LAYERS.forEach((layer, idx) => {
            const wg = new THREE.Group();
            wg.rotation.y = Math.PI / 4;
            const scaleXZ = 1.0 - idx * 0.045;
            wg.scale.set(scaleXZ, 1, scaleXZ);
            const colorHex = new THREE.Color(layer.color).getHex();

            const wMat = new THREE.MeshPhysicalMaterial({
              color: isDark ? 0x071526 : 0xe2edf8,
              emissive: colorHex,
              emissiveIntensity: 0.24,
              roughness: 0.14,
              metalness: 0.12,
              transmission: 0.62,
              thickness: 0.4,
              clearcoat: 0.9,
              transparent: true,
              opacity: 0.85,
            });
            wg.add(new THREE.Mesh(waferGeo, wMat));

            const edgeMat = new THREE.LineBasicMaterial({
              color: colorHex,
              transparent: true,
              opacity: 0.9,
            });
            wg.add(new THREE.LineSegments(new THREE.EdgesGeometry(waferGeo), edgeMat));
            lab.add(wg);
            wafers.push({ group: wg, mat: wMat, edgeMat });
          });

          // Flanking Curved Holographic HUD Wing Screens (Reference Image 2 Top-Left!)
          (['left', 'right'] as const).forEach((side, i) => {
            const wingG = new THREE.Group();
            wingG.position.set(side === 'left' ? -2.75 : 2.75, 0.25, -0.35);
            wingG.rotation.y = side === 'left' ? 0.42 : -0.42;

            wingG.add(
              new THREE.Mesh(
                wingGeo,
                new THREE.MeshPhysicalMaterial({
                  color: 0x071526,
                  roughness: 0.18,
                  transmission: 0.55,
                  thickness: 0.3,
                  transparent: true,
                  opacity: 0.8,
                })
              )
            );
            if (wingRimGeo) {
              wingG.add(
                new THREE.Mesh(
                  wingRimGeo,
                  new THREE.MeshBasicMaterial({ color: i === 0 ? 0x00e5ff : 0x8b5cf6 })
                )
              );
            }
            const hudTex = createWingHudTexture(
              THREE,
              side,
              AI_PROCESSOR_LAYERS[stateRef.current.activeLayerIdx]?.label ?? 'Model Inference'
            );
            disposables.push(hudTex);
            const face = new THREE.Mesh(
              new THREE.PlaneGeometry(1.52, 1.85),
              new THREE.MeshBasicMaterial({ map: hudTex, transparent: true, opacity: 0.92 })
            );
            face.position.z = 0.04;
            wingG.add(face);
            lab.add(wingG);
          });
        });

        // Rising Holographic Data Particles scaled by graphics quality
        const ptCount = Math.max(36, Math.round(140 * preset.particleFactor));
        const ptPositions = new Float32Array(ptCount * 3);
        for (let i = 0; i < ptCount; i++) {
          ptPositions[i * 3] = (Math.random() - 0.5) * 1.9;
          ptPositions[i * 3 + 1] = -1.7 + Math.random() * 4.1;
          ptPositions[i * 3 + 2] = (Math.random() - 0.5) * 1.9;
        }
        const ptGeo = new THREE.BufferGeometry();
        ptGeo.setAttribute('position', new THREE.BufferAttribute(ptPositions, 3));
        const ptMat = new THREE.PointsMaterial({
          color: 0x78e8ff,
          size: 0.048,
          transparent: true,
          opacity: 0.85,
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
        let lastFrameMs = 0;
        const targetYs = new Float32Array(AI_PROCESSOR_LAYERS.length);

        const render = () => {
          if (disposed || !booted) return;
          rafId = requestAnimationFrame(render);
          const now = performance.now();
          if (!inView || now - lastFrameMs < preset.frameIntervalMs) return;
          lastFrameMs = now;
          const dt = Math.min(0.05, (now - lastMs) * 0.001);
          lastMs = now;

          const st = stateRef.current;
          if (!st.paused) {
            elapsed += dt;
          }

          const spacing = st.expanded ? 0.55 : 0.2;
          const baseY = st.expanded ? -1.15 : -0.45;

          wafers.forEach((wItem, idx) => {
            const isHighlighted = idx === st.activeLayerIdx;
            const hoverBob = st.paused ? 0 : Math.sin(elapsed * 1.5 + idx * 0.7) * 0.04;
            const ty = baseY + idx * spacing + hoverBob;
            targetYs[idx] += (ty - targetYs[idx]) * 0.1;

            wItem.group.position.y = targetYs[idx];
            wItem.group.rotation.y = Math.PI / 4 + Math.sin(elapsed * 0.35 + idx * 0.15) * 0.16;
            const s = (1.0 - idx * 0.045) * (isHighlighted ? 1.12 : 1.0);
            wItem.group.scale.set(s, 1, s);

            wItem.mat.emissiveIntensity = isHighlighted ? 0.65 : 0.18;
            wItem.mat.opacity = isHighlighted ? 0.94 : 0.68;
            wItem.edgeMat.opacity = isHighlighted ? 1.0 : 0.45;
          });

          if (!st.paused) {
            const posArr = ptGeo.attributes.position as ThreeNS.BufferAttribute;
            for (let i = 0; i < ptCount; i++) {
              let y = posArr.getY(i) + dt * 0.85;
              if (y > 2.35) y = -1.7;
              posArr.setY(i, y);
            }
            posArr.needsUpdate = true;
            cloud.rotation.y = elapsed * 0.22;
            if (emitterRing) emitterRing.rotation.y = elapsed * 0.2;
          }

          renderer.render(scene, camera);
        };

        render();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          ro.disconnect();
          disposables.forEach((d) => d.dispose());
          ptGeo.dispose();
          ptMat.dispose();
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
      aria-label="Interactive 3D Holographic AI Processor Stack"
      className="h-[360px] w-full sm:h-[440px]"
    />
  );
}
