'use client';

import React, { useEffect, useRef, useState } from 'react';
import type * as ThreeNS from 'three';
import { usePortfolioPrefs, type ThemeMode } from './ThemeProvider';
import { disposeRendererSafely, getQualityPreset, useWebGLSupport } from '@/lib/webgl';

/**
 * Custom GLSL Vertical Holographic Light Curtain Shader:
 * Generates smooth cyan upward projection shafts from the circular projector plinth into the central glass display.
 */
const BEAM_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BEAM_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    // Vertical fade from bottom projector rings upward into the glass display
    float vertFade = pow(1.0 - vUv.y, 1.45) * smoothstep(0.0, 0.14, vUv.y);
    // Horizontal holographic column curtain streaks
    float stripes = 0.55 + 0.45 * sin(vUv.x * 58.0 + sin(uTime * 0.6) * 1.4);
    float secondary = 0.6 + 0.4 * cos(vUv.x * 96.0 - uTime * 1.1);
    float sweep = 0.8 + 0.2 * sin(vUv.y * 18.0 - uTime * 2.1);
    vec3 cyan = vec3(0.0, 0.9, 1.0);
    vec3 ice = vec3(0.48, 0.91, 1.0);
    vec3 col = mix(cyan, ice, stripes * 0.65);
    float alpha = vertFade * (0.28 + 0.52 * stripes * secondary) * sweep * uIntensity;
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Full-Viewport Hybrid Laboratory WebGL + Layered Scenic Backdrop:
 * - Architectural photorealistic laboratory background layer (lab-interior.webp) with smooth pointer parallax & dark scrim
 * - Custom GLSL upward volumetric projection beams aligned over the metallic projector plinth
 * - Rotating interactive 3D optical emitter rings & rising holographic light photons
 * - Automatically fades cleanly when scrolled past the homepage into midnight laboratory Obsidian (#030712)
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
  const glHostRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const { resolvedQuality, reportSlowFrame } = usePortfolioPrefs();
  const webglSupported = useWebGLSupport();
  const [heroVisible, setHeroVisible] = useState(true);
  const canRender = active && heroVisible && !reducedMotion && webglSupported;
  const [webglFailed, setWebglFailed] = useState(false);
  const webglReady = canRender && !webglFailed;
  const isDark = theme === 'dark';

  // Pause and dispose hero WebGL beams when scrolled cleanly past Hero
  useEffect(() => {
    if (!active) return;
    let lastVisible = true;
    let settleTimer: number | undefined;
    const onScrollThreshold = () => {
      const inHero = window.scrollY < Math.max(480, window.innerHeight * 0.95);
      if (inHero === lastVisible) return;
      lastVisible = inHero;
      clearTimeout(settleTimer);
      if (inHero) {
        setHeroVisible(true);
      } else {
        settleTimer = window.setTimeout(() => {
          setHeroVisible(false);
        }, 400);
      }
    };
    window.addEventListener('scroll', onScrollThreshold, { passive: true });
    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScrollThreshold);
    };
  }, [active]);

  // Smooth rAF pointer parallax & passive scroll fade (zero CSS var cascades)
  useEffect(() => {
    if (!active) return;
    let disposed = false;
    let px = 0;
    let py = 0;
    let pRaf = 0;

    const applyBgTransform = () => {
      pRaf = 0;
      if (disposed || !bgLayerRef.current) return;
      const scrollRatio = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.72));
      bgLayerRef.current.style.opacity = String(Math.max(0, 1 - scrollRatio * 1.25));
      if (!reducedMotion) {
        bgLayerRef.current.style.transform = `translate3d(${(-px * 8).toFixed(1)}px, ${(-py * 5).toFixed(1)}px, 0)`;
      }
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || window.scrollY > window.innerHeight * 0.7) return;
      px = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      py = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      if (!pRaf) pRaf = requestAnimationFrame(applyBgTransform);
    };

    const onScroll = () => {
      if (!pRaf) pRaf = requestAnimationFrame(applyBgTransform);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      disposed = true;
      if (pRaf) cancelAnimationFrame(pRaf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [active, reducedMotion]);

  // Real-time Three.js Custom GLSL Projection Curtains + Optical Emitter Rings + Photons
  useEffect(() => {
    if (!canRender || !glHostRef.current) return;
    let disposed = false;
    let rafId = 0;
    let cleanup: (() => void) | undefined;
    const preset = getQualityPreset(resolvedQuality);

    const launchGL = () => {
      if (disposed || !glHostRef.current) return;

      import('three').then((THREE) => {
        if (disposed || !glHostRef.current) return;

        const w = window.innerWidth;
        const h = window.innerHeight;
        const isMobile = w < 768;

        let renderer: ThreeNS.WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: preset.antialias && !isMobile,
            alpha: true,
            powerPreference: 'high-performance',
          });
        } catch {
          setWebglFailed(true);
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
        renderer.setSize(w, h);
        renderer.domElement.style.display = 'block';
        renderer.domElement.style.width = '100%';
        renderer.domElement.style.height = '100%';
        renderer.domElement.style.pointerEvents = 'none';
        glHostRef.current.innerHTML = '';
        glHostRef.current.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, w / Math.max(1, h), 0.1, 60);
        camera.position.set(0, 0.25, isMobile ? 16.5 : 11.8);
        camera.lookAt(0, -0.35, 0);

        const holoStage = new THREE.Group();
        scene.add(holoStage);

        // 1. Custom GLSL Volumetric Upward Light Curtains aligned flush between projector plinth & glass base
        const beamUniforms = {
          uTime: { value: 0 },
          uIntensity: { value: isDark ? 0.96 : 0.48 },
        };
        const beamMat = new THREE.ShaderMaterial({
          vertexShader: BEAM_VERTEX_SHADER,
          fragmentShader: BEAM_FRAGMENT_SHADER,
          uniforms: beamUniforms,
          transparent: true,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const outerBeamGeo = new THREE.CylinderGeometry(4.35, 2.85, 2.75, 64, 1, true);
        const outerBeam = new THREE.Mesh(outerBeamGeo, beamMat);
        outerBeam.position.set(0, -1.65, 0.2);
        holoStage.add(outerBeam);

        const innerBeamGeo = new THREE.CylinderGeometry(3.0, 1.6, 2.9, 48, 1, true);
        const innerBeam = new THREE.Mesh(innerBeamGeo, beamMat);
        innerBeam.position.set(0, -1.55, 0.2);
        holoStage.add(innerBeam);

        // 2. Rotating Interactive 3D Optical Calibration Rings Hovering Above Plinth
        const ringGeo1 = new THREE.RingGeometry(2.35, 2.41, 72);
        const ringMat1 = new THREE.MeshBasicMaterial({
          color: 0x00e5ff,
          transparent: true,
          opacity: isDark ? 0.65 : 0.35,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        });
        const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
        ring1.rotation.x = -Math.PI / 2;
        ring1.position.set(0, -2.55, 0.2);
        holoStage.add(ring1);

        const ringGeo2 = new THREE.RingGeometry(1.48, 1.52, 64);
        const ringMat2 = new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          transparent: true,
          opacity: isDark ? 0.45 : 0.25,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
        });
        const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
        ring2.rotation.x = -Math.PI / 2;
        ring2.position.set(0, -2.35, 0.2);
        holoStage.add(ring2);

        // 3. Rising Optical Projection Particles scaled cleanly by Adaptive Graphics Quality
        const pCount = Math.max(18, Math.round((isMobile ? 42 : 76) * preset.particleFactor));
        const pPositions = new Float32Array(pCount * 3);
        const pSpeeds = new Float32Array(pCount);
        for (let i = 0; i < pCount; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = 0.6 + Math.random() * 2.45;
          pPositions[i * 3] = Math.cos(a) * r;
          pPositions[i * 3 + 1] = -2.85 + Math.random() * 3.8;
          pPositions[i * 3 + 2] = 0.2 + Math.sin(a) * r * 0.45;
          pSpeeds[i] = 0.008 + Math.random() * 0.014;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
        const pMat = new THREE.PointsMaterial({
          color: 0x78e8ff,
          size: 0.055,
          transparent: true,
          opacity: isDark ? 0.72 : 0.35,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const photons = new THREE.Points(pGeo, pMat);
        holoStage.add(photons);

        let pX = 0;
        let pY = 0;
        let sX = 0;
        let sY = 0;
        let visible = !document.hidden;
        let lastRenderMs = 0;

        const onPointer = (e: PointerEvent) => {
          pX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        };

        const onResize = () => {
          const nw = window.innerWidth;
          const nh = window.innerHeight;
          const mob = nw < 768;
          camera.aspect = nw / Math.max(1, nh);
          camera.position.z = mob ? 16.5 : 11.8;
          camera.updateProjectionMatrix();
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, preset.dprCap));
          renderer.setSize(nw, nh);
        };

        let lastScrollMs = 0;
        const onScrollPause = () => {
          lastScrollMs = performance.now();
        };
        window.addEventListener('scroll', onScrollPause, { passive: true });

        const onVis = () => {
          visible = !document.hidden;
        };

        const onContextLost = (e: Event) => {
          e.preventDefault();
          cancelAnimationFrame(rafId);
        };

        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
        document.addEventListener('visibilitychange', onVis);
        renderer.domElement.addEventListener('webglcontextlost', onContextLost);

        const start = performance.now();
        const animate = () => {
          if (disposed) return;
          rafId = requestAnimationFrame(animate);
          if (!visible) return;

          const now = performance.now();
          if (now - lastRenderMs < preset.frameIntervalMs) return;
          // Yield compositor frames momentarily during active fast page scrolling
          if (now - lastScrollMs < 75) return;
          lastRenderMs = now;

          const heroOut = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.72));
          holoStage.visible = heroOut < 0.98;
          if (!holoStage.visible) return;

          const fStart = performance.now();
          const t = (now - start) * 0.001;
          beamUniforms.uTime.value = t;
          sX += (pX - sX) * 0.06;
          sY += (pY - sY) * 0.06;

          camera.position.x = sX * 0.35;
          camera.position.y = 0.25 - sY * 0.16 - heroOut * 0.5;
          camera.lookAt(0, -0.35, 0);

          ring1.rotation.z = t * 0.25;
          ring2.rotation.z = -t * 0.35;
          outerBeam.rotation.y = t * 0.08;

          const attr = pGeo.attributes.position as ThreeNS.BufferAttribute;
          for (let i = 0; i < pCount; i++) {
            let py = attr.getY(i) + pSpeeds[i];
            if (py > 1.15) py = -2.85;
            attr.setY(i, py);
          }
          attr.needsUpdate = true;

          renderer.render(scene, camera);
          reportSlowFrame(performance.now() - fStart);
        };
        animate();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          window.removeEventListener('pointermove', onPointer);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('scroll', onScrollPause);
          document.removeEventListener('visibilitychange', onVis);
          renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
          outerBeamGeo.dispose();
          innerBeamGeo.dispose();
          ringGeo1.dispose();
          ringGeo2.dispose();
          pGeo.dispose();
          beamMat.dispose();
          ringMat1.dispose();
          ringMat2.dispose();
          pMat.dispose();
          disposeRendererSafely(renderer);
        };
      });
    };

    // Defer secondary WebGL beam overlay cleanly past initial LCP paint & mobile hydration window
    const delayMs = resolvedQuality === 'performance' || resolvedQuality === 'balanced' ? 1600 : 850;
    const timeoutId = globalThis.setTimeout(launchGL, delayMs);

    return () => {
      disposed = true;
      clearTimeout(timeoutId);
      cleanup?.();
    };
  }, [canRender, isDark, resolvedQuality, reportSlowFrame]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Layer 1: Architectural Futuristic Laboratory Interior Backdrop (Zero Text / Zero Center Clutter) */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          transform: 'scale(1.03)',
        }}
      >
        <img
          src="/assets/lab/lab-interior.webp"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className={`h-full w-full object-cover object-center ${
            isDark ? 'opacity-100 brightness-[0.94] contrast-[1.12]' : 'opacity-20 brightness-125'
          }`}
        />
        {/* Ambient Cyan & Restrained Violet Floor/Depth Lighting Wash */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 68% 45% at 50% 82%, rgba(0, 229, 255, 0.28) 0%, rgba(139, 92, 246, 0.16) 40%, rgba(3, 7, 18, 0.34) 76%, rgba(3, 7, 18, 0.85) 100%)'
              : 'radial-gradient(ellipse 68% 45% at 50% 82%, rgba(2, 132, 199, 0.16) 0%, rgba(238, 245, 252, 0.86) 72%)',
          }}
        />
      </div>

      {/* Layer 2: Real-Time Three.js GLSL Upward Light Curtains, Optical Emitter Rings & Hologram Photons */}
      {webglReady && <div ref={glHostRef} className="absolute inset-0" />}
    </div>
  );
}
