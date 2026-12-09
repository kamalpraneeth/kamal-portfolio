'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

/**
 * Fallback static studio horizon when reduced-motion is enabled,
 * Quick Overview mode is active, or WebGL is unavailable.
 */
function StaticInfinityBackdrop({ theme }: { theme: ThemeMode }) {
  const isDark = theme === 'dark';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-700"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse 70% 58% at 76% 42%, rgba(36, 76, 120, 0.24) 0%, rgba(8, 20, 38, 0.36) 44%, #02050c 100%)'
          : 'radial-gradient(ellipse 70% 58% at 76% 42%, rgba(167, 199, 231, 0.34) 0%, rgba(226, 236, 248, 0.45) 48%, #f4f7fb 100%)',
      }}
    >
      <svg
        viewBox="0 0 1200 700"
        className="absolute right-[-6%] top-1/2 h-[72vh] w-auto -translate-y-1/2 opacity-20"
        fill="none"
      >
        <path
          d="M 180 350 C 180 180, 460 180, 600 350 C 740 520, 1020 520, 1020 350 C 1020 180, 740 180, 600 350 C 460 520, 180 520, 180 350 Z"
          stroke={isDark ? '#a7c7e7' : '#244c78'}
          strokeWidth="2"
        />
        <path
          d="M 220 350 C 220 220, 470 220, 600 350 C 730 480, 980 480, 980 350 C 980 220, 730 220, 600 350 C 470 480, 220 480, 220 350 Z"
          stroke={isDark ? '#cbd9ea' : '#1b3b60'}
          strokeWidth="1"
          strokeDasharray="6 10"
        />
      </svg>
    </div>
  );
}

/**
 * Generates an in-memory equirectangular studio reflection map using Canvas2D
 * so brushed titanium metallic surfaces receive directional softbox rim highlights
 * without external HDR downloads.
 */
function buildStudioEnvTexture(THREE: typeof import('three'), isDark: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    if (isDark) {
      grad.addColorStop(0.0, '#02050c');
      grad.addColorStop(0.24, '#0c1c36');
      grad.addColorStop(0.42, '#a7c7e7');
      grad.addColorStop(0.49, '#f8fafc');
      grad.addColorStop(0.56, '#244c78');
      grad.addColorStop(0.78, '#081426');
      grad.addColorStop(1.0, '#02050c');
    } else {
      grad.addColorStop(0.0, '#d8e6f5');
      grad.addColorStop(0.32, '#f8fafc');
      grad.addColorStop(0.5, '#ffffff');
      grad.addColorStop(0.68, '#90b4d8');
      grad.addColorStop(1.0, '#cbd9ea');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    // Subtle secondary studio strip light at azimuth
    const strip = ctx.createRadialGradient(196, 46, 2, 196, 46, 44);
    strip.addColorStop(0, isDark ? 'rgba(248,250,252,0.95)' : 'rgba(255,255,255,1)');
    strip.addColorStop(0.45, isDark ? 'rgba(167,199,231,0.4)' : 'rgba(167,199,231,0.5)');
    strip.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = strip;
    ctx.fillRect(140, 0, 116, 100);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function InfinityCanvas({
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
  const canRenderWebGL = browserHasWebGL && webglReady;

  useEffect(() => {
    if (!canRenderWebGL || reducedMotion || !active) return;
    const container = hostRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let bootTimerId: number | null = null;
    let cleanupFns: Array<() => void> = [];

    // Defer WebGL boot slightly so critical typography & SSR paint finish cleanly first
    bootTimerId = window.setTimeout(() => {
      if (disposed) return;

      import('three').then((THREE) => {
        if (disposed || !hostRef.current) return;

        const width = window.innerWidth;
        const height = window.innerHeight;
        const isMobile = width < 768;
        const isDark = theme === 'dark';

        const scene = new THREE.Scene();
        const envTexture = buildStudioEnvTexture(THREE, isDark);
        scene.environment = envTexture;
        scene.environmentIntensity = isDark ? 1.15 : 0.72;
        scene.fog = new THREE.FogExp2(isDark ? 0x02050c : 0xf4f7fb, isMobile ? 0.042 : 0.032);

        const camera = new THREE.PerspectiveCamera(44, width / Math.max(1, height), 0.1, 100);
        camera.position.set(0, 0.15, isMobile ? 10.4 : 8.4);

        let renderer: import('three').WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: !isMobile,
            alpha: true,
            powerPreference: 'high-performance',
          });
        } catch {
          setWebglReady(false);
          envTexture.dispose();
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = isDark ? 1.18 : 1.02;
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.pointerEvents = 'none';
        hostRef.current.appendChild(renderer.domElement);

        // Studio Key / Rim / Fill Lighting
        const keyLight = new THREE.DirectionalLight(isDark ? 0xf8fafc : 0xffffff, 2.3);
        keyLight.position.set(6, 5, 7);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(isDark ? 0x7cb2e8 : 0x244c78, 1.9);
        rimLight.position.set(-7, 3, -5);
        scene.add(rimLight);

        const underFill = new THREE.PointLight(isDark ? 0x244c78 : 0x6495c9, 4.5, 22);
        underFill.position.set(2, -4, 4);
        scene.add(underFill);

        // Master Kinetic Architecture Group
        const sculptureGroup = new THREE.Group();
        sculptureGroup.position.set(isMobile ? 0 : 2.35, isMobile ? -1.45 : 0.06, isMobile ? -2.2 : 0);
        sculptureGroup.scale.setScalar(isMobile ? 0.78 : 1.04);
        scene.add(sculptureGroup);

        // Parametric Lemniscate Infinity Spine
        const curvePoints: import('three').Vector3[] = [];
        const samples = 140;
        const a = 3.05;
        for (let i = 0; i < samples; i++) {
          const t = (i / samples) * Math.PI * 2;
          const denom = 1 + Math.sin(t) * Math.sin(t);
          const x = (a * Math.cos(t)) / denom;
          const y = (a * Math.sin(t) * Math.cos(t)) / denom;
          const z = Math.sin(t * 2) * 0.62 + Math.cos(t * 3) * 0.22;
          curvePoints.push(new THREE.Vector3(x, y * 1.16, z));
        }
        const curve = new THREE.CatmullRomCurve3(curvePoints, true, 'catmullrom', 0.5);

        const spineGeo = new THREE.TubeGeometry(curve, isMobile ? 96 : 180, 0.042, 12, true);
        const spineMat = new THREE.MeshStandardMaterial({
          color: isDark ? 0x102442 : 0x1b3b60,
          metalness: 0.92,
          roughness: 0.24,
        });
        const spineMesh = new THREE.Mesh(spineGeo, spineMat);
        sculptureGroup.add(spineMesh);

        // Brushed Titanium Louver Fins along the Infinity Manifold
        const finCount = isMobile ? 84 : 180;
        const finGeo = new THREE.BoxGeometry(0.036, 0.62, 0.21);
        const finMat = new THREE.MeshStandardMaterial({
          color: isDark ? 0xd9e8f8 : 0x2a4f7c,
          metalness: 0.92,
          roughness: 0.19,
        });
        const fins = new THREE.InstancedMesh(finGeo, finMat, finCount);
        const colorA = new THREE.Color(isDark ? 0x9fc0e6 : 0x1b3b60);
        const colorB = new THREE.Color(isDark ? 0xf8fafc : 0x5d84b3);
        const tmpColor = new THREE.Color();
        const dummy = new THREE.Object3D();
        const up = new THREE.Vector3(0, 1, 0);

        const updateFins = (elapsed: number) => {
          for (let i = 0; i < finCount; i++) {
            const u = (i / finCount + elapsed * 0.011) % 1;
            const pos = curve.getPointAt(u);
            const tan = curve.getTangentAt(u).normalize();
            dummy.position.copy(pos);
            dummy.quaternion.setFromUnitVectors(up, tan);
            dummy.rotateY(u * Math.PI * 6 + elapsed * 0.28);
            const taper = 0.72 + 0.34 * Math.sin(u * Math.PI * 4 + elapsed * 0.55);
            dummy.scale.set(1, taper, 0.9 + 0.2 * Math.cos(u * Math.PI * 2));
            dummy.updateMatrix();
            fins.setMatrixAt(i, dummy.matrix);

            const mix = 0.5 + 0.5 * Math.sin(u * Math.PI * 4);
            tmpColor.copy(colorA).lerp(colorB, mix);
            fins.setColorAt(i, tmpColor);
          }
          fins.instanceMatrix.needsUpdate = true;
          if (fins.instanceColor) fins.instanceColor.needsUpdate = true;
        };
        updateFins(0);
        sculptureGroup.add(fins);

        // Twin Precision Optical Fiber Conduits
        const offsetConduitPoints = (offsetMul: number) =>
          curvePoints.map((pt, idx) => {
            const t = (idx / samples) * Math.PI * 2;
            return new THREE.Vector3(
              pt.x + Math.cos(t * 2) * 0.24 * offsetMul,
              pt.y + Math.sin(t * 2) * 0.18 * offsetMul,
              pt.z + 0.26 * offsetMul
            );
          });

        const conduitCurveA = new THREE.CatmullRomCurve3(offsetConduitPoints(1), true);
        const conduitCurveB = new THREE.CatmullRomCurve3(offsetConduitPoints(-1), true);

        const conduitGeoA = new THREE.TubeGeometry(conduitCurveA, isMobile ? 80 : 150, 0.014, 8, true);
        const conduitGeoB = new THREE.TubeGeometry(conduitCurveB, isMobile ? 80 : 150, 0.011, 8, true);
        const conduitMat = new THREE.MeshBasicMaterial({
          color: isDark ? 0xa7c7e7 : 0x244c78,
          transparent: true,
          opacity: isDark ? 0.42 : 0.28,
        });
        sculptureGroup.add(new THREE.Mesh(conduitGeoA, conduitMat));
        sculptureGroup.add(new THREE.Mesh(conduitGeoB, conduitMat));

        // Crystalline Signal Relay Nodes traveling along conduits
        const nodeGeo = new THREE.IcosahedronGeometry(0.068, 0);
        const nodeMat = new THREE.MeshStandardMaterial({
          color: isDark ? 0xf8fafc : 0x081426,
          emissive: isDark ? 0x6ea8e0 : 0x244c78,
          emissiveIntensity: 0.75,
          metalness: 0.5,
          roughness: 0.2,
        });
        const nodeCount = isMobile ? 6 : 10;
        const relayNodes: Array<{ mesh: import('three').Mesh; offset: number; speed: number; trackA: boolean }> = [];
        for (let i = 0; i < nodeCount; i++) {
          const mesh = new THREE.Mesh(nodeGeo, nodeMat);
          sculptureGroup.add(mesh);
          relayNodes.push({
            mesh,
            offset: i / nodeCount,
            speed: 0.038 + (i % 3) * 0.012,
            trackA: i % 2 === 0,
          });
        }

        // Architectural Calibration Horizon Arcs (subtle machined reference hairlines behind sculpture)
        const arcGroup = new THREE.Group();
        const arcMat = new THREE.LineBasicMaterial({
          color: isDark ? 0x244c78 : 0x94adc9,
          transparent: true,
          opacity: isDark ? 0.35 : 0.25,
        });
        const arcGeos: import('three').BufferGeometry[] = [];
        [3.8, 5.1].forEach((radius, idx) => {
          const pts: import('three').Vector3[] = [];
          const segs = 96;
          for (let i = 0; i <= segs; i++) {
            const a0 = (i / segs) * Math.PI * 1.45 + idx * 0.9;
            pts.push(new THREE.Vector3(Math.cos(a0) * radius, Math.sin(a0) * radius * 0.52, -1.6 - idx * 0.9));
          }
          const g = new THREE.BufferGeometry().setFromPoints(pts);
          arcGeos.push(g);
          arcGroup.add(new THREE.Line(g, arcMat));
        });
        sculptureGroup.add(arcGroup);

        // Restrained Precision Depth Dust (crisp procedural micro-points, zero bright clutter)
        const dustCount = isMobile ? 110 : 240;
        const dustPositions = new Float32Array(dustCount * 3);
        for (let i = 0; i < dustCount; i++) {
          dustPositions[i * 3] = (Math.random() - 0.5) * 18;
          dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
          dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
        const dustMat = new THREE.PointsMaterial({
          color: isDark ? 0xa7c7e7 : 0x244c78,
          size: isMobile ? 0.032 : 0.026,
          transparent: true,
          opacity: isDark ? 0.34 : 0.2,
          depthWrite: false,
        });
        const dustPoints = new THREE.Points(dustGeo, dustMat);
        scene.add(dustPoints);

        // Interactive Pointer & Scroll State
        let pointerX = 0;
        let pointerY = 0;
        let smoothPX = 0;
        let smoothPY = 0;
        let scrollProgress = 0;
        let smoothScroll = 0;
        let pageVisible = !document.hidden;

        const updateScroll = () => {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        };
        updateScroll();

        const onPointerMove = (e: PointerEvent) => {
          pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        };

        const onResize = () => {
          if (!renderer) return;
          const w = window.innerWidth;
          const h = window.innerHeight;
          const mobileNow = w < 768;
          camera.aspect = w / Math.max(1, h);
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileNow ? 1.25 : 1.75));
          renderer.setSize(w, h);
          updateScroll();
        };

        const onVisibilityChange = () => {
          pageVisible = !document.hidden;
        };

        const onContextLost = (e: Event) => {
          e.preventDefault();
          cancelAnimationFrame(rafId);
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('scroll', updateScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
        document.addEventListener('visibilitychange', onVisibilityChange);
        renderer.domElement.addEventListener('webglcontextlost', onContextLost);

        const clock = new THREE.Clock();
        const camTargetPos = new THREE.Vector3();
        const sculptureTargetPos = new THREE.Vector3();

        const renderFrame = () => {
          if (disposed) return;
          rafId = requestAnimationFrame(renderFrame);
          if (!pageVisible) return;

          const elapsed = clock.getElapsedTime();
          smoothPX += (pointerX - smoothPX) * 0.05;
          smoothPY += (pointerY - smoothPY) * 0.05;
          smoothScroll += (scrollProgress - smoothScroll) * 0.065;

          const mobileNow = window.innerWidth < 768;

          // Multi-stage Scroll Camera & Monolith Transformation
          // 0.0->0.16: Hero | 0.16->0.48: Expertise & Projects Horizon | 0.48->0.82: Architecture Diagonal Matrix | 0.82->1.0: Final Contact Horizon
          const p = smoothScroll;
          const heroRightX = mobileNow ? 0 : 2.35;
          const baseScale = mobileNow ? 0.78 : 1.04;

          sculptureTargetPos.set(
            heroRightX * (1 - Math.sin(p * Math.PI) * 0.55),
            mobileNow ? -1.45 + p * 0.65 : 0.08 - Math.sin(p * Math.PI) * 0.42,
            mobileNow ? -2.2 - p * 0.8 : -p * 1.4
          );
          sculptureGroup.position.lerp(sculptureTargetPos, 0.08);
          sculptureGroup.scale.setScalar(baseScale * (1 - p * 0.12));

          sculptureGroup.rotation.y = elapsed * 0.09 + smoothPX * 0.22 + p * 1.45;
          sculptureGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.08 - smoothPY * 0.14 + Math.sin(p * Math.PI) * 0.55;
          sculptureGroup.rotation.z = Math.cos(elapsed * 0.18) * 0.05 + p * 0.28;

          camTargetPos.set(
            smoothPX * 0.35 - p * 0.8,
            0.15 - smoothPY * 0.28 + Math.sin(p * Math.PI) * 0.9,
            (mobileNow ? 10.4 : 8.4) + Math.sin(p * Math.PI) * 1.1
          );
          camera.position.lerp(camTargetPos, 0.06);
          camera.lookAt(
            sculptureGroup.position.x * (mobileNow ? 0.1 : 0.35),
            mobileNow ? -0.35 : 0,
            0
          );

          // Dim gently behind text-heavy mid-scroll sections so foreground typography always stays ultra-legible
          const midDim = mobileNow
            ? 0.52 - Math.sin(p * Math.PI) * 0.18
            : 1.0 - Math.sin(p * Math.PI) * 0.35;
          conduitMat.opacity = (isDark ? 0.42 : 0.26) * midDim;
          arcMat.opacity = (isDark ? 0.32 : 0.22) * midDim;

          updateFins(elapsed);

          for (const node of relayNodes) {
            const u = (node.offset + elapsed * node.speed) % 1;
            const track = node.trackA ? conduitCurveA : conduitCurveB;
            node.mesh.position.copy(track.getPointAt(u));
            node.mesh.rotation.x = elapsed * 0.8;
            node.mesh.rotation.y = elapsed * 1.1;
          }

          dustPoints.rotation.y = elapsed * 0.012 + smoothPX * 0.03;
          arcGroup.rotation.z = elapsed * 0.03;

          renderer.render(scene, camera);
        };

        renderFrame();

        cleanupFns = [
          () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('scroll', updateScroll);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', onVisibilityChange);
            renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
            spineGeo.dispose();
            spineMat.dispose();
            finGeo.dispose();
            finMat.dispose();
            conduitGeoA.dispose();
            conduitGeoB.dispose();
            conduitMat.dispose();
            nodeGeo.dispose();
            nodeMat.dispose();
            arcGeos.forEach((g) => g.dispose());
            arcMat.dispose();
            dustGeo.dispose();
            dustMat.dispose();
            envTexture.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode) {
              renderer.domElement.parentNode.removeChild(renderer.domElement);
            }
          },
        ];
      });
    }, 90);

    return () => {
      disposed = true;
      if (bootTimerId !== null) window.clearTimeout(bootTimerId);
      cleanupFns.forEach((fn) => fn());
    };
  }, [canRenderWebGL, reducedMotion, active, theme]);

  if (!canRenderWebGL || reducedMotion || !active) {
    return <StaticInfinityBackdrop theme={theme} />;
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
