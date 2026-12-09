'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

const ATMOS_VERT = `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ATMOS_FRAG = `
  uniform vec3 uSunDir;
  uniform float uDark;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float intensity = pow(clamp(0.62 - dot(n, viewDir), 0.0, 1.0), 4.0);
    float sunAlign = smoothstep(-0.35, 0.85, dot(n, normalize(uSunDir)));
    vec3 cosmicBlue = vec3(0.141, 0.298, 0.471);
    vec3 iceSilver  = vec3(0.655, 0.780, 0.906);
    vec3 col = mix(cosmicBlue, iceSilver, sunAlign * 0.82);
    float darkMul = uDark > 0.5 ? 1.0 : 0.18;
    gl_FragColor = vec4(col * 1.15, intensity * (0.28 + 0.72 * sunAlign) * darkMul);
  }
`;

function createStarDiscTexture(THREE: typeof import('three')) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(248, 250, 252, 1)');
  grad.addColorStop(0.28, 'rgba(167, 199, 231, 0.9)');
  grad.addColorStop(0.65, 'rgba(36, 76, 120, 0.25)');
  grad.addColorStop(1, 'rgba(2, 5, 12, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

async function loadBitmapTexture(THREE: typeof import('three'), url: string) {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(blob, { imageOrientation: 'flipY' });
      const tex = new THREE.Texture(bitmap);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      return tex;
    }
  } catch {
    // Fallback below
  }
  const tex = new THREE.TextureLoader().load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function StaticCosmicBackdrop({ theme }: { theme: ThemeMode }) {
  const dark = theme === 'dark';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: dark
          ? 'radial-gradient(ellipse 85% 65% at 72% 92%, rgba(36,76,120,0.24), rgba(8,20,38,0.68) 46%, #02050c 86%)'
          : 'radial-gradient(ellipse 85% 65% at 72% 92%, rgba(167,199,231,0.34), rgba(226,236,248,0.8) 50%, #f4f7fb 90%)',
      }}
    >
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <radialGradient id="nasaHorizonFallback" cx="38%" cy="18%" r="72%">
            <stop offset="0%" stopColor={dark ? '#a7c7e7' : '#ffffff'} stopOpacity="0.45" />
            <stop offset="45%" stopColor={dark ? '#244c78' : '#a7c7e7'} stopOpacity="0.32" />
            <stop offset="100%" stopColor={dark ? '#02050c' : '#e6eef7'} stopOpacity="0.96" />
          </radialGradient>
        </defs>
        <circle cx="960" cy="1170" r="640" fill="url(#nasaHorizonFallback)" />
      </svg>
    </div>
  );
}

export function CosmicCanvas({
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
  const [scrollDim, setScrollDim] = useState(1);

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

    const params =
      typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const heroPreset = params?.get('hero') || '3';

    const delay = typeof window !== 'undefined' && window.innerWidth < 768 ? 1400 : 40;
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
          alpha: false,
          antialias: !isMobile,
          powerPreference: isMobile ? 'default' : 'high-performance',
        });
      } catch {
        return;
      }

      const setSize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setPixelRatio(w < 768 ? 0.9 : Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
      };
      setSize();
      renderer.toneMapping = THREE.NoToneMapping;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(themeRef.current === 'dark' ? '#02050c' : '#f4f7fb');
      const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 180);
      camera.position.set(0, 0.25, 9.0);

      const disposables: Array<{ dispose: () => void }> = [];

      const sunDir = new THREE.Vector3(0.82, 0.42, 0.22).normalize();
      const ambient = new THREE.AmbientLight(0x93abc7, themeRef.current === 'dark' ? 0.12 : 1.05);
      const sunLight = new THREE.DirectionalLight(0xf8fafc, themeRef.current === 'dark' ? 1.85 : 0.95);
      sunLight.position.copy(sunDir).multiplyScalar(20);
      const rimFill = new THREE.DirectionalLight(0x244c78, 0.35);
      rimFill.position.set(-10, -4, 4);
      scene.add(ambient, sunLight, rimFill);

      // 1. Crisp Circular Multi-Depth Starfield
      const starTex = createStarDiscTexture(THREE);
      if (starTex) disposables.push(starTex);

      const starCount = isMobile ? 480 : 1600;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      const palette = [
        new THREE.Color('#F8FAFC'),
        new THREE.Color('#A7C7E7'),
        new THREE.Color('#8FB3D9'),
      ];
      for (let i = 0; i < starCount; i++) {
        const i3 = i * 3;
        positions[i3] = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 52;
        positions[i3 + 1] = ((Math.sin(i * 78.233) * 43758.5453) % 1) * 34;
        positions[i3 + 2] = -5 - ((i * 0.6180339) % 1) * 38;
        const c = palette[i % 8 === 0 ? 1 : i % 3 === 0 ? 2 : 0];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const starMat = new THREE.PointsMaterial({
        size: isMobile ? 0.24 : 0.22,
        map: starTex ?? undefined,
        alphaTest: 0.01,
        vertexColors: true,
        transparent: true,
        opacity: themeRef.current === 'dark' ? 0.96 : 0.25,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const stars = new THREE.Points(starGeo, starMat);
      scene.add(stars);
      disposables.push(starGeo, starMat);

      await nextFrame();
      if (disposed) {
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }

      // Fetch NASA textures cleanly off main thread via createImageBitmap
      const [earthDay, earthClouds, moonTex] = await Promise.all([
        loadBitmapTexture(THREE, '/assets/space/earth-day.webp'),
        loadBitmapTexture(THREE, '/assets/space/earth-clouds.webp'),
        loadBitmapTexture(THREE, '/assets/space/moon-surface.webp'),
      ]);
      if (disposed) {
        earthDay.dispose();
        earthClouds.dispose();
        moonTex.dispose();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }
      disposables.push(earthDay, earthClouds, moonTex);

      await nextFrame();
      if (disposed) {
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }

      const horizonGroup = new THREE.Group();
      const radiusByPreset = heroPreset === '3' ? 4.2 : heroPreset === '2' ? 3.15 : 3.45;
      const planetRadius = isMobile ? 2.85 : radiusByPreset;
      const posByPreset =
        heroPreset === '2'
          ? new THREE.Vector3(2.45, -1.65, 0.05)
          : heroPreset === '3'
            ? new THREE.Vector3(isMobile ? 0.9 : 1.7, isMobile ? -3.05 : -3.45, -0.15)
            : new THREE.Vector3(isMobile ? 0.85 : 1.75, isMobile ? -2.95 : -2.95, 0.0);

      horizonGroup.position.copy(posByPreset);
      horizonGroup.rotation.z = 0.26;
      scene.add(horizonGroup);

      const segs = isMobile ? 32 : 60;
      const earthGeo = new THREE.SphereGeometry(planetRadius, segs, segs);
      // Lightweight matte-astronomical Lambert shading (fast mobile compile + crisp coastline relief)
      const earthMat = new THREE.MeshLambertMaterial({
        map: earthDay,
        color: new THREE.Color(themeRef.current === 'dark' ? '#ffffff' : '#dce8f6'),
      });
      const earthMesh = new THREE.Mesh(earthGeo, earthMat);
      earthMesh.rotation.y = 2.15;
      horizonGroup.add(earthMesh);
      disposables.push(earthGeo, earthMat);

      const cloudGeo = new THREE.SphereGeometry(planetRadius * 1.008, segs, segs);
      const cloudMat = new THREE.MeshLambertMaterial({
        map: earthClouds,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
      });
      const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
      horizonGroup.add(cloudMesh);
      disposables.push(cloudGeo, cloudMat);

      const atmosUniforms = {
        uSunDir: { value: sunDir },
        uDark: { value: themeRef.current === 'dark' ? 1.0 : 0.0 },
      };
      const atmosGeo = new THREE.SphereGeometry(planetRadius * 1.055, segs, segs);
      const atmosMat = new THREE.ShaderMaterial({
        vertexShader: ATMOS_VERT,
        fragmentShader: ATMOS_FRAG,
        uniforms: atmosUniforms,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      });
      const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
      horizonGroup.add(atmosMesh);
      disposables.push(atmosGeo, atmosMat);

      const moonGeo = new THREE.SphereGeometry(isMobile ? 0.3 : 0.42, 24, 24);
      const moonMat = new THREE.MeshLambertMaterial({
        map: moonTex,
        color: new THREE.Color(themeRef.current === 'dark' ? '#ffffff' : '#dbe5f2'),
      });
      const moonMesh = new THREE.Mesh(moonGeo, moonMat);
      moonMesh.position.set(isMobile ? 1.45 : 3.55, isMobile ? 1.65 : 1.75, -4.6);
      scene.add(moonMesh);
      disposables.push(moonGeo, moonMat);

      let pointerX = 0;
      let pointerY = 0;
      let scrollProgress = 0;
      let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      let contextLost = false;
      let paused = document.hidden;
      let lastTheme: ThemeMode | null = null;

      const updateScroll = () => {
        scrollProgress = Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
        const mobNow = window.innerWidth < 768;
        let targetOpacity = 1;
        if (scrollProgress > 0.14 && scrollProgress < 0.85) {
          targetOpacity = mobNow ? 0.3 : 0.4;
        }
        setScrollDim(targetOpacity);
      };
      setScrollDim(1);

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
      let lastDraw = -1;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (paused || contextLost) return;

        const t = clock.getElapsedTime();
        if (isMobile && lastDraw >= 0 && t - lastDraw < 0.033) return;
        lastDraw = t;

        if (lastTheme !== themeRef.current) {
          lastTheme = themeRef.current;
          const dark = lastTheme === 'dark';
          (scene.background as InstanceType<typeof THREE.Color>).set(dark ? '#02050c' : '#f4f7fb');
          ambient.intensity = dark ? 0.12 : 1.05;
          sunLight.intensity = dark ? 1.85 : 0.9;
          earthMat.color.set(dark ? '#ffffff' : '#dce8f6');
          moonMat.color.set(dark ? '#ffffff' : '#dbe5f2');
          atmosUniforms.uDark.value = dark ? 1.0 : 0.0;
          starMat.opacity = dark ? 0.96 : 0.2;
        }

        const driftX = pointerX * 0.2;
        const driftY = pointerY * 0.14;

        const targetCamX = driftX - Math.sin(scrollProgress * Math.PI) * 1.1;
        const targetCamY = 0.25 + driftY - scrollProgress * 0.85;
        const targetCamZ = 9.0 - Math.sin(scrollProgress * Math.PI) * 1.4;

        camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
        camera.lookAt(camera.position.x * 0.18, -scrollProgress * 0.5, 0);

        const sinkEarth = Math.min(1, scrollProgress * 4.2) * 5.6;
        horizonGroup.position.x = THREE.MathUtils.lerp(
          horizonGroup.position.x,
          posByPreset.x + pointerX * 0.12 - scrollProgress * 0.9,
          0.05
        );
        horizonGroup.position.y = THREE.MathUtils.lerp(
          horizonGroup.position.y,
          posByPreset.y - sinkEarth + pointerY * 0.08,
          0.05
        );

        const moonRise = Math.max(0, scrollProgress - 0.78) * 1.6;
        moonMesh.position.y = THREE.MathUtils.lerp(
          moonMesh.position.y,
          (isMobile ? 1.65 : 1.75) - scrollProgress * 1.2 + moonRise,
          0.05
        );
        moonMesh.rotation.y = t * 0.025;

        earthMesh.rotation.y = 2.15 + t * 0.02;
        cloudMesh.rotation.y = 2.15 + t * 0.029;
        stars.rotation.y = t * 0.004 + pointerX * 0.015;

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
    }, delay);

    return () => {
      disposed = true;
      window.clearTimeout(bootTimer);
      cleanupFn?.();
    };
  }, [webglSupported, reducedMotion, active]);

  if (!webglSupported || reducedMotion || !active) {
    return <StaticCosmicBackdrop theme={theme} />;
  }

  // Keep Light mode backdrop softly washed so dark #081426 typography retains high contrast everywhere
  const computedOpacity = theme === 'light' ? Math.min(scrollDim, 0.24) : scrollDim;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity: computedOpacity, transition: 'opacity 360ms ease' }}
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-screen"
    />
  );
}
