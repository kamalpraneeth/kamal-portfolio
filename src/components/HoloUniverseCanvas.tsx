'use client';

import React, { useEffect, useRef, useState } from 'react';
import type * as ThreeNS from 'three';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';
import { createHoloPanelScreenTexture } from '@/lib/hologramMaterials';

/**
 * Accessible static architectural glass backdrop for reduced motion / no WebGL / Quick Overview.
 */
function StaticHoloBackdrop({ theme }: { theme: ThemeMode }) {
  const isDark = theme === 'dark';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse 80% 60% at 72% 38%, rgba(0, 229, 255, 0.14) 0%, rgba(65, 105, 225, 0.12) 45%, #030712 100%)'
          : 'radial-gradient(ellipse 80% 60% at 72% 38%, rgba(2, 132, 199, 0.14) 0%, rgba(65, 105, 225, 0.08) 45%, #f1f6fb 100%)',
      }}
    >
      <svg
        viewBox="0 0 1200 720"
        className="absolute inset-0 h-full w-full opacity-20"
        fill="none"
      >
        <rect
          x="180"
          y="90"
          width="940"
          height="520"
          rx="16"
          stroke={isDark ? '#00E5FF' : '#0369A1'}
          strokeWidth="1.5"
          transform="skewY(-3)"
        />
        <line
          x1="0"
          y1="590"
          x2="1200"
          y2="590"
          stroke={isDark ? '#78E8FF' : '#0284C7'}
          strokeWidth="1"
          strokeDasharray="6 10"
        />
      </svg>
    </div>
  );
}

/**
 * Environment 01 + Persistent Holographic Chamber Canvas
 * Optimized single-shader Fresnel glass architecture with lightweight panel edge bezels,
 * clean scroll-fade isolation past 10% scroll, and frame-paced rendering for smooth performance.
 */
export function HoloUniverseCanvas({
  theme,
  reducedMotion,
  active,
}: {
  theme: ThemeMode;
  reducedMotion: boolean;
  active: boolean;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const browserHasWebGL = useWebGLSupport();
  const [webglReady, setWebglReady] = useState(true);
  const canRender = browserHasWebGL && webglReady && !reducedMotion && active;

  useEffect(() => {
    if (!canRender || !hostRef.current) return;
    let disposed = false;
    let rafId = 0;
    let cleanup: (() => void) | undefined;

    let introSeen = false;
    try {
      introSeen = window.sessionStorage.getItem('bkp-holo-intro') === '1';
      window.sessionStorage.setItem('bkp-holo-intro', '1');
    } catch {
      introSeen = false;
    }

    const bootTimer = globalThis.setTimeout(() => {
      if (disposed || !hostRef.current) return;

      import('three').then((THREE) => {
        if (disposed || !hostRef.current) return;

        const w = window.innerWidth;
        const h = window.innerHeight;
        const isMobile = w < 768;
        const isDark = theme === 'dark';

        let renderer: ThreeNS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: false,
            alpha: true,
            powerPreference: 'high-performance',
          });
        } catch {
          setWebglReady(false);
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.25));
        renderer.setSize(w, h);
        renderer.toneMapping = THREE.NoToneMapping;
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.pointerEvents = 'none';
        hostRef.current.innerHTML = '';
        hostRef.current.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(isDark ? 0x030712 : 0xf1f6fb, isMobile ? 0.044 : 0.036);

        const camera = new THREE.PerspectiveCamera(46, w / Math.max(1, h), 0.1, 80);
        camera.position.set(0, 0.25, isMobile ? 11.4 : 8.2);

        // Master Holographic Projection Chamber shifted right on desktop and lower on mobile for crystal-clear typography separation
        const chamber = new THREE.Group();
        chamber.position.set(isMobile ? 0 : 2.15, isMobile ? -2.28 : -0.1, isMobile ? -1.65 : -0.2);
        chamber.rotation.y = isMobile ? -0.04 : -0.22;
        chamber.rotation.x = 0.06;
        scene.add(chamber);

        const texList: ThreeNS.CanvasTexture[] = [];

        // Translucent Glass Perimeter Backdrop using lightweight Basic Material + Neon Edge Frame (zero heavy full-screen GLSL loop)
        const perimeterMat = new THREE.MeshBasicMaterial({
          color: isDark ? 0x071526 : 0xdbeafe,
          transparent: true,
          opacity: isDark ? 0.34 : 0.24,
          side: THREE.DoubleSide,
          depthWrite: false,
        });

        const outerGlassGeo = new THREE.PlaneGeometry(isMobile ? 7.4 : 9.6, isMobile ? 4.4 : 5.4);
        const outerGlass = new THREE.Mesh(outerGlassGeo, perimeterMat);
        outerGlass.position.z = -1.75;
        chamber.add(outerGlass);

        const edgeGeo = new THREE.EdgesGeometry(
          new THREE.BoxGeometry(isMobile ? 7.4 : 9.6, isMobile ? 4.4 : 5.4, 0.06)
        );
        const edgeMat = new THREE.LineBasicMaterial({
          color: isDark ? 0x00e5ff : 0x0369a1,
          transparent: true,
          opacity: isDark ? 0.8 : 0.48,
        });
        const outerEdges = new THREE.LineSegments(edgeGeo, edgeMat);
        outerEdges.position.z = -1.72;
        chamber.add(outerEdges);

        // Signature BKP Projection Pad
        const padGeo = new THREE.RingGeometry(0.95, 1.06, 40);
        const padMat = new THREE.MeshBasicMaterial({
          color: isDark ? 0x00e5ff : 0x0284c7,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        });
        const padRing = new THREE.Mesh(padGeo, padMat);
        padRing.rotation.x = -Math.PI / 2;
        padRing.position.set(1.65, -2.05, -0.35);
        chamber.add(padRing);

        // Floating Layered Holographic Interface Panes using fast Vector Edge Bezels (0 extra shaders!)
        const exhibitConfigs = [
          {
            code: '01 // ANALYTICS + AWS',
            title: 'PredictIQ',
            subtitle: 'XGBoost + SHAP · Power BI · Terraform',
            accentHex: '#00e5ff',
            metricLabel: '0.8391 AUC · 62 DAX · 39 AWS RES',
            pos: isMobile ? [-1.15, 0.05, -0.1] : [1.45, -1.25, 0.25],
            rotY: 0.14,
            edgeColor: 0x00e5ff,
          },
          {
            code: '02 // AGENTIC RAG',
            title: 'EKIA Agent',
            subtitle: 'pgvector HNSW · LangGraph · 4-Tier ACL',
            accentHex: '#8b5cf6',
            metricLabel: '15/15 PASS · 88% COV · CITATIONS',
            pos: isMobile ? [1.2, -0.4, 0.25] : [2.85, 0.45, 0.48],
            rotY: -0.2,
            edgeColor: 0x8b5cf6,
          },
          {
            code: '03 // ITSM AIOPS',
            title: 'ServiceNow AI',
            subtitle: 'Scoped x_snc_ai_ops · HITL Routing',
            accentHex: '#78e8ff',
            metricLabel: '3-TIER CONFIDENCE · AUDIT TRAIL',
            pos: isMobile ? [0, -1.65, -0.45] : [3.35, -1.55, -0.35],
            rotY: -0.28,
            edgeColor: 0x4169e1,
          },
        ];

        const panes: Array<{ g: ThreeNS.Group; baseY: number; phase: number }> = [];
        const paneMatRefs: Array<ThreeNS.MeshBasicMaterial> = [];
        const paneEdgeRefs: Array<ThreeNS.LineBasicMaterial> = [];
        const panePlaneGeo = new THREE.PlaneGeometry(2.35, 1.48);
        const bezelGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.42, 1.54, 0.08));

        exhibitConfigs.forEach((cfg, idx) => {
          const g = new THREE.Group();
          g.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
          g.rotation.y = cfg.rotY;

          const tex = createHoloPanelScreenTexture(THREE, cfg);
          if (tex) texList.push(tex);
          const screenMat = new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            opacity: introSeen ? 0.92 : 0.0,
            side: THREE.DoubleSide,
          });
          paneMatRefs.push(screenMat);
          g.add(new THREE.Mesh(panePlaneGeo, screenMat));

          const bezelLineMat = new THREE.LineBasicMaterial({
            color: cfg.edgeColor,
            transparent: true,
            opacity: isDark ? 0.9 : 0.72,
          });
          paneEdgeRefs.push(bezelLineMat);
          const bezel = new THREE.LineSegments(bezelGeo, bezelLineMat);
          bezel.position.z = -0.04;
          g.add(bezel);

          chamber.add(g);
          panes.push({ g, baseY: cfg.pos[1], phase: idx * 1.35 });
        });

        // Batched Neural Constellation Nodes (1 Points draw call instead of 22 Sphere Meshes) + Fiber Lines
        const nodePts: ThreeNS.Vector3[] = [];
        const nodeCount = isMobile ? 14 : 22;
        const nodePositions = new Float32Array(nodeCount * 3);
        for (let i = 0; i < nodeCount; i++) {
          const p = new THREE.Vector3(
            (Math.sin(i * 2.17) * 0.5 + ((i % 6) - 2.5) * 0.22) * 7.2,
            Math.cos(i * 1.63) * 2.35,
            -1.45 + (i % 3) * 0.35
          );
          nodePts.push(p);
          nodePositions[i * 3] = p.x;
          nodePositions[i * 3 + 1] = p.y;
          nodePositions[i * 3 + 2] = p.z;
        }
        const nodeGeo = new THREE.BufferGeometry();
        nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
        const nodeMat = new THREE.PointsMaterial({
          color: isDark ? 0x78e8ff : 0x0284c7,
          size: 0.14,
          transparent: true,
          opacity: 0.85,
        });
        chamber.add(new THREE.Points(nodeGeo, nodeMat));

        const linePositions: number[] = [];
        for (let i = 0; i < nodePts.length; i++) {
          for (let j = i + 1; j < nodePts.length; j++) {
            if (nodePts[i].distanceTo(nodePts[j]) < 2.7) {
              linePositions.push(
                nodePts[i].x,
                nodePts[i].y,
                nodePts[i].z,
                nodePts[j].x,
                nodePts[j].y,
                nodePts[j].z
              );
            }
          }
        }
        const webGeo = new THREE.BufferGeometry();
        webGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        const webMat = new THREE.LineBasicMaterial({
          color: isDark ? 0x00e5ff : 0x4169e1,
          transparent: true,
          opacity: isDark ? 0.28 : 0.2,
        });
        chamber.add(new THREE.LineSegments(webGeo, webMat));

        // Lightweight Ambient Depth Dust
        const dustCount = isMobile ? 55 : 110;
        const dustPos = new Float32Array(dustCount * 3);
        for (let i = 0; i < dustCount; i++) {
          dustPos[i * 3] = (Math.random() - 0.5) * 14;
          dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
          dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
        const dustMat = new THREE.PointsMaterial({
          color: isDark ? 0x78e8ff : 0x0369a1,
          size: 0.036,
          transparent: true,
          opacity: isDark ? 0.42 : 0.22,
          depthWrite: false,
        });
        const dustCloud = new THREE.Points(dustGeo, dustMat);
        scene.add(dustCloud);

        // Perspective Architectural Floor Grid
        const grid = new THREE.GridHelper(
          30,
          24,
          isDark ? 0x00e5ff : 0x0284c7,
          isDark ? 0x0b1a30 : 0xcbd5e1
        );
        grid.position.y = -2.45;
        const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
        gridMats.forEach((m) => {
          m.transparent = true;
          m.opacity = isDark ? 0.16 : 0.22;
        });
        scene.add(grid);

        let pointerX = 0;
        let pointerY = 0;
        let smoothPX = 0;
        let smoothPY = 0;
        let scrollP = 0;
        let smoothScroll = 0;
        let visible = !document.hidden;

        let lastInteractionMs = performance.now();
        const onScroll = () => {
          lastInteractionMs = performance.now();
          const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          scrollP = Math.min(1, Math.max(0, window.scrollY / max));
        };
        onScroll();

        const onPointer = (e: PointerEvent) => {
          lastInteractionMs = performance.now();
          pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        };

        const onResize = () => {
          const nw = window.innerWidth;
          const nh = window.innerHeight;
          const mobileNow = nw < 768;
          camera.aspect = nw / Math.max(1, nh);
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileNow ? 1.1 : 1.4));
          renderer.setSize(nw, nh);
          onScroll();
        };

        const onVis = () => {
          visible = !document.hidden;
        };

        const onContextLost = (e: Event) => {
          e.preventDefault();
          cancelAnimationFrame(rafId);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
        document.addEventListener('visibilitychange', onVis);
        renderer.domElement.addEventListener('webglcontextlost', onContextLost);

        const startMs = performance.now();
        let lastRenderMs = 0;
        let lastRenderDurationMs = 4;

        const animate = () => {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
          if (!visible) return;

          const now = performance.now();
          const isInteractiveBurst = now - lastInteractionMs < 900;
          // Adaptive frame pacing driven by actual measured GPU/software frame cost (§52):
          // Hardware GPUs (<8ms) sustain 60fps interaction / 30fps ambient; slow software rasterizers adapt cleanly to avoid UI thread blocking.
          const adaptiveCooldown =
            lastRenderDurationMs > 16
              ? Math.min(260, lastRenderDurationMs * 5.5)
              : isInteractiveBurst
                ? 16
                : 33;
          if (now - lastRenderMs < adaptiveCooldown) return;
          lastRenderMs = now;

          const t = (now - startMs) * 0.001;
          smoothPX += (pointerX - smoothPX) * 0.08;
          smoothPY += (pointerY - smoothPY) * 0.08;
          smoothScroll += (scrollP - smoothScroll) * 0.1;

          const activateFactor = introSeen ? 1 : Math.min(1, t / 0.85);
          // Fade hero chamber panes out completely before Environment 02 (#ai-lab) enters viewport!
          const heroOut = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.52));
          const chamberFade = Math.max(0, 1 - heroOut);
          chamber.visible = chamberFade > 0.02;
          const mobileNow = window.innerWidth < 768;

          if (chamber.visible) {
            perimeterMat.opacity = (isDark ? 0.34 : 0.24) * activateFactor * chamberFade;

            paneMatRefs.forEach((mat) => {
              mat.opacity = 0.92 * activateFactor * chamberFade;
            });
            paneEdgeRefs.forEach((mat) => {
              mat.opacity = (isDark ? 0.9 : 0.72) * activateFactor * chamberFade;
            });
            edgeMat.opacity = (isDark ? 0.85 : 0.55) * activateFactor * chamberFade;
            webMat.opacity = (isDark ? 0.28 : 0.18) * activateFactor * chamberFade;
            padMat.opacity = 0.65 * activateFactor * chamberFade;

            chamber.position.set(
              (mobileNow ? 0 : 2.15) - heroOut * 0.6,
              (mobileNow ? -2.28 : -0.1) + heroOut * 0.85,
              (mobileNow ? -1.65 : -0.2) - heroOut * 4.0
            );
            chamber.rotation.y = (mobileNow ? -0.06 : -0.22) + smoothPX * 0.07 + Math.sin(t * 0.24) * 0.03;
            chamber.rotation.x = 0.06 - smoothPY * 0.05;

            panes.forEach((p) => {
              p.g.position.y = p.baseY + Math.sin(t * 0.95 + p.phase) * 0.07;
            });
            padRing.rotation.z = t * 0.25;
          }

          camera.position.set(
            smoothPX * 0.24,
            0.25 - smoothPY * 0.18,
            (mobileNow ? 11.4 : 8.2) + smoothScroll * 1.4
          );
          camera.lookAt(0, 0, 0);

          dustCloud.rotation.y = t * 0.015 + smoothPX * 0.025;
          const rStart = performance.now();
          renderer.render(scene, camera);
          lastRenderDurationMs = lastRenderDurationMs * 0.6 + (performance.now() - rStart) * 0.4;
        };

        animate();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('pointermove', onPointer);
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVis);
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
          perimeterMat.dispose();
          outerGlassGeo.dispose();
          panePlaneGeo.dispose();
          bezelGeo.dispose();
          padGeo.dispose();
          padMat.dispose();
          paneMatRefs.forEach((m) => m.dispose());
          paneEdgeRefs.forEach((m) => m.dispose());
          texList.forEach((tx) => tx.dispose());
          edgeGeo.dispose();
          edgeMat.dispose();
          nodeGeo.dispose();
          nodeMat.dispose();
          webGeo.dispose();
          webMat.dispose();
          dustGeo.dispose();
          dustMat.dispose();
          renderer.dispose();
          if (renderer.domElement.parentNode) {
            renderer.domElement.parentNode.removeChild(renderer.domElement);
          }
        };
      });
    }, 120);

    return () => {
      disposed = true;
      globalThis.clearTimeout(bootTimer);
      cleanup?.();
    };
  }, [canRender, theme]);

  if (!canRender) {
    return <StaticHoloBackdrop theme={theme} />;
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
