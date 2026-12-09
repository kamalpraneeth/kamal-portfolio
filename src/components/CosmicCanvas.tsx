'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

const NEBULA_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const NEBULA_FRAG = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uDark;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv - 0.5;
    float n1 = fbm(uv * 2.8 + vec2(uTime * 0.012, uScroll * 0.6));
    float n2 = fbm(uv * 5.2 - vec2(uScroll * 0.45, uTime * 0.01));
    float band = smoothstep(0.24, 0.86, n1 * 0.72 + n2 * 0.42);
    float dust = smoothstep(0.45, 0.92, n2);

    vec3 deepSpace = uDark > 0.5 ? vec3(0.019, 0.012, 0.051) : vec3(0.955, 0.941, 0.988);
    vec3 indigo = uDark > 0.5 ? vec3(0.090, 0.067, 0.184) : vec3(0.885, 0.858, 0.960);
    vec3 violet = uDark > 0.5 ? vec3(0.474, 0.322, 0.780) : vec3(0.680, 0.580, 0.890);
    vec3 gold = uDark > 0.5 ? vec3(0.914, 0.659, 0.365) : vec3(0.850, 0.680, 0.480);

    vec3 col = mix(deepSpace, indigo, band * 0.88);
    col = mix(col, violet, smoothstep(0.48, 0.95, n1) * (uDark > 0.5 ? 0.38 : 0.24));
    float sunGlow = exp(-length(uv - vec2(0.32, 0.26)) * 3.1);
    col += gold * (sunGlow * (uDark > 0.5 ? 0.22 : 0.14) + dust * (uDark > 0.5 ? 0.05 : 0.03));

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PLANET_VERT = `
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorldPos;
  void main() {
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const PLANET_FRAG = `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform float uDark;
  uniform float uMobile;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorldPos;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
          mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
          mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }

  float fbm3(vec3 p) {
    float v = 0.5 * noise3(p);
    p = p * 2.04 + vec3(1.3, 2.7, 0.9);
    v += 0.25 * noise3(p);
    if (uMobile < 0.5) {
      p = p * 2.04 + vec3(1.3, 2.7, 0.9);
      v += 0.125 * noise3(p);
      p = p * 2.04 + vec3(1.3, 2.7, 0.9);
      v += 0.0625 * noise3(p);
    }
    return v;
  }

  void main() {
    vec3 n = normalize(vNormal);
    vec3 sPos = normalize(vPos);
    float swirl = fbm3(sPos * 3.1 + vec3(uTime * 0.02, 0.0, uTime * 0.015));
    float bands = fbm3(vec3(sPos.x * 2.4, sPos.y * 6.8 + swirl * 0.9, sPos.z * 2.4));

    vec3 crustDark = uDark > 0.5 ? vec3(0.055, 0.042, 0.125) : vec3(0.84, 0.80, 0.93);
    vec3 crustMid  = uDark > 0.5 ? vec3(0.220, 0.165, 0.420) : vec3(0.75, 0.69, 0.89);
    vec3 crustRim  = uDark > 0.5 ? vec3(0.914, 0.659, 0.365) : vec3(0.84, 0.62, 0.38);

    vec3 surface = mix(crustDark, crustMid, smoothstep(0.25, 0.78, bands));
    float clouds = smoothstep(0.45, 0.85, swirl);
    surface = mix(surface, vec3(0.96, 0.94, 1.0), clouds * (uDark > 0.5 ? 0.26 : 0.38));

    float ndotl = dot(n, normalize(uSunDir));
    float diffuse = smoothstep(-0.18, 0.92, ndotl);
    float terminator = exp(-abs(ndotl) * 6.5) * smoothstep(-0.22, 0.28, ndotl);

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.4);

    vec3 nightGlow = uDark > 0.5 ? crustDark * 0.22 : vec3(0.88, 0.84, 0.96);
    vec3 dayColor = uDark > 0.5 ? surface * (0.14 + 1.08 * diffuse) : surface * (0.86 + 0.18 * diffuse);
    vec3 lit = mix(nightGlow, dayColor, diffuse);
    float rimScale = uDark > 0.5 ? 1.0 : 0.35;
    lit += crustRim * (terminator * 0.55 + fresnel * max(ndotl + 0.35, 0.0) * 0.95) * rimScale;
    lit += vec3(0.474, 0.322, 0.780) * fresnel * (uDark > 0.5 ? 0.38 : 0.14);

    gl_FragColor = vec4(lit, 1.0);
  }
`;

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
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float rim = pow(clamp(0.68 - dot(normalize(vNormal), viewDir), 0.0, 1.0), 3.2);
    float sunAlign = smoothstep(-0.3, 0.85, dot(normalize(vNormal), normalize(uSunDir)));
    vec3 violet = vec3(0.474, 0.322, 0.780);
    vec3 gold = vec3(0.914, 0.659, 0.365);
    vec3 halo = mix(violet, gold, sunAlign * 0.78);
    float intensity = uDark > 0.5 ? 1.4 : 0.28;
    gl_FragColor = vec4(halo * rim * intensity, rim * (0.28 + 0.62 * sunAlign) * (uDark > 0.5 ? 1.0 : 0.35));
  }
`;

const RING_VERT = `
  varying vec3 vLocal;
  varying vec3 vWorld;
  void main() {
    vLocal = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const RING_FRAG = `
  uniform vec3 uPlanetCenter;
  uniform float uPlanetRadius;
  uniform vec3 uSunDir;
  varying vec3 vLocal;
  varying vec3 vWorld;
  void main() {
    float r = length(vLocal.xy);
    float t = clamp((r - 3.6) / 3.4, 0.0, 1.0);
    float fade = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.74, 1.0, t));
    float gap = 1.0 - smoothstep(0.0, 0.025, abs(t - 0.56)) * 0.72;
    float ringlets = 0.62 + 0.38 * sin(t * 95.0 + sin(t * 22.0) * 1.4);

    // Subtle planetary umbra across the back side of rings
    vec3 rel = vWorld - uPlanetCenter;
    vec3 sunN = normalize(uSunDir);
    float proj = dot(rel, sunN);
    float perpDist = length(rel - sunN * proj);
    float shadow = (proj < 0.0) ? smoothstep(uPlanetRadius * 0.85, uPlanetRadius * 1.08, perpDist) : 1.0;

    vec3 dust = mix(vec3(0.474, 0.322, 0.780), vec3(0.914, 0.659, 0.365), t * 0.65 + ringlets * 0.25);
    dust = mix(dust, vec3(0.96, 0.945, 1.0), ringlets * 0.22);

    float alpha = fade * gap * ringlets * 0.56 * mix(0.22, 1.0, shadow);
    gl_FragColor = vec4(dust * mix(0.28, 1.05, shadow), alpha);
  }
`;

export function StaticCosmicBackdrop({ theme }: { theme: ThemeMode }) {
  const dark = theme === 'dark';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        background: dark
          ? 'radial-gradient(ellipse 90% 65% at 72% 84%, rgba(233,168,93,0.16), rgba(121,82,199,0.18) 38%, rgba(23,17,47,0.72) 66%, #05030d 100%)'
          : 'radial-gradient(ellipse 90% 65% at 72% 84%, rgba(154,91,19,0.12), rgba(121,82,199,0.12) 40%, #ede8f8 72%, #f7f4fc 100%)',
      }}
    >
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full opacity-90">
        <defs>
          <radialGradient id="horizonPlanetGrad" cx="35%" cy="22%" r="72%">
            <stop offset="0%" stopColor={dark ? '#e9a85d' : '#c7853b'} stopOpacity="0.45" />
            <stop offset="42%" stopColor={dark ? '#7952c7' : '#8b68d6'} stopOpacity="0.32" />
            <stop offset="100%" stopColor={dark ? '#05030d' : '#ede8f8'} stopOpacity="0.96" />
          </radialGradient>
        </defs>
        <ellipse
          cx="960"
          cy="860"
          rx="980"
          ry="210"
          transform="rotate(-14 960 860)"
          fill="none"
          stroke={dark ? 'rgba(233,168,93,0.28)' : 'rgba(154,91,19,0.2)'}
          strokeWidth="22"
        />
        <circle cx="960" cy="1150" r="640" fill="url(#horizonPlanetGrad)" />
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
  const [canvasOpacity, setCanvasOpacity] = useState(1);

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

    const delay = typeof window !== 'undefined' && window.innerWidth < 768 ? 1100 : 40;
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
        renderer.setPixelRatio(w < 768 ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(w, h, false);
      };
      setSize();
      renderer.toneMapping = isMobile ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(themeRef.current === 'dark' ? '#05030d' : '#f7f4fc');
      const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 160);
      camera.position.set(0, 0.35, 9.2);

      const disposables: Array<{ dispose: () => void }> = [];

      // 1. Deep Nebula Sky Quad (Desktop only; mobile uses lightweight point/horizon atmosphere on solid background)
      const nebulaUniforms = {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uDark: { value: themeRef.current === 'dark' ? 1.0 : 0.0 },
      };
      let skyMesh: InstanceType<typeof THREE.Mesh> | null = null;
      if (!isMobile) {
        const skyGeo = new THREE.PlaneGeometry(78, 46);
        const skyMat = new THREE.ShaderMaterial({
          vertexShader: NEBULA_VERT,
          fragmentShader: NEBULA_FRAG,
          uniforms: nebulaUniforms,
          depthWrite: false,
        });
        skyMesh = new THREE.Mesh(skyGeo, skyMat);
        skyMesh.position.set(0, 0, -34);
        scene.add(skyMesh);
        disposables.push(skyGeo, skyMat);
      }

      await nextFrame();
      if (disposed) {
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }

      // 2. Multi-Layer Starfield & Space Dust
      const starCount = isMobile ? 420 : 1400;
      const positions = new Float32Array(starCount * 3);
      const colors = new Float32Array(starCount * 3);
      const palette = [
        new THREE.Color('#F5F1FF'),
        new THREE.Color('#E9A85D'),
        new THREE.Color('#C4B5FD'),
      ];
      for (let i = 0; i < starCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 46;
        positions[i3 + 1] = ((Math.sin(i * 78.233) * 43758.5453) % 1) * 30;
        positions[i3 + 2] = -4 - ((i * 0.6180339) % 1) * 28;
        const c = palette[i % 11 === 0 ? 1 : i % 5 === 0 ? 2 : 0];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const starMat = new THREE.PointsMaterial({
        size: isMobile ? 0.095 : 0.085,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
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

      // 3. Cosmic Horizon Planet + Atmospheric Halo + Rings (Sweeps naturally past viewport bottom/right)
      const horizonGroup = new THREE.Group();
      const basePos = isMobile ? new THREE.Vector3(1.1, -3.15, -0.5) : new THREE.Vector3(2.45, -3.1, 0.2);
      horizonGroup.position.copy(basePos);
      scene.add(horizonGroup);

      const sunDir = new THREE.Vector3(0.72, 0.54, 0.42).normalize();
      const planetRadius = isMobile ? 2.8 : 3.25;
      const segs = isMobile ? 36 : 64;

      const planetUniforms = {
        uTime: { value: 0 },
        uSunDir: { value: sunDir },
        uDark: { value: themeRef.current === 'dark' ? 1.0 : 0.0 },
        uMobile: { value: isMobile ? 1.0 : 0.0 },
      };
      const planetGeo = new THREE.SphereGeometry(planetRadius, segs, segs);
      const planetMat = new THREE.ShaderMaterial({
        vertexShader: PLANET_VERT,
        fragmentShader: PLANET_FRAG,
        uniforms: planetUniforms,
      });
      const planetMesh = new THREE.Mesh(planetGeo, planetMat);
      horizonGroup.add(planetMesh);
      disposables.push(planetGeo, planetMat);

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

      const ringGeo = new THREE.RingGeometry(planetRadius * 1.25, planetRadius * 2.28, isMobile ? 64 : 112);
      const ringMat = new THREE.ShaderMaterial({
        vertexShader: RING_VERT,
        fragmentShader: RING_FRAG,
        uniforms: {
          uPlanetCenter: { value: horizonGroup.position },
          uPlanetRadius: { value: planetRadius },
          uSunDir: { value: sunDir },
        },
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.set(Math.PI * 0.41, -0.18, 0.24);
      horizonGroup.add(ringMesh);
      disposables.push(ringGeo, ringMat);

      await nextFrame();
      if (disposed) {
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        return;
      }

      let pointerX = 0;
      let pointerY = 0;
      let scrollProgress = 0;
      let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      let contextLost = false;
      let paused = document.hidden;
      let lastTheme: ThemeMode | null = null;

      const updateScroll = () => {
        scrollProgress = Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
        nebulaUniforms.uScroll.value = scrollProgress;
        // Keep cosmic atmosphere gently luminous throughout destinations; calmest over dense sections
        const mobNow = window.innerWidth < 768;
        let targetOpacity = mobNow ? 0.88 : 1;
        if (scrollProgress > 0.14 && scrollProgress < 0.84) {
          targetOpacity = mobNow ? 0.36 : 0.46;
        }
        setCanvasOpacity(targetOpacity);
      };
      setCanvasOpacity(isMobile ? 0.88 : 1);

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

        planetUniforms.uTime.value = t;
        nebulaUniforms.uTime.value = t;

        if (lastTheme !== themeRef.current) {
          lastTheme = themeRef.current;
          const darkVal = lastTheme === 'dark' ? 1.0 : 0.0;
          nebulaUniforms.uDark.value = darkVal;
          planetUniforms.uDark.value = darkVal;
          atmosUniforms.uDark.value = darkVal;
          (scene.background as InstanceType<typeof THREE.Color>).set(
            lastTheme === 'dark' ? '#05030d' : '#f7f4fc'
          );
          starMat.opacity = lastTheme === 'dark' ? 0.92 : 0.35;
        }

        const mob = window.innerWidth < 768;
        const driftX = pointerX * 0.24;
        const driftY = pointerY * 0.16;

        // Smooth camera flight along Destinations 01 -> 07 (sinking planet below horizon mid-scroll, rising back toward warm Final Horizon)
        const targetCamX = driftX + Math.sin(scrollProgress * Math.PI) * -1.4;
        const targetCamY = 0.35 + driftY - scrollProgress * 1.1;
        const targetCamZ = 9.2 - Math.sin(scrollProgress * Math.PI) * 1.8;

        camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.04);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.04);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.04);
        camera.lookAt(camera.position.x * 0.2, -scrollProgress * 0.65, 0);

        const horizonDrop = scrollProgress * 3.8;
        const finalRise = Math.max(0, scrollProgress - 0.82) * 8.5;
        horizonGroup.position.x = THREE.MathUtils.lerp(
          horizonGroup.position.x,
          (mob ? 1.1 : 2.45) - scrollProgress * 1.3 + pointerX * 0.14,
          0.04
        );
        horizonGroup.position.y = THREE.MathUtils.lerp(
          horizonGroup.position.y,
          (mob ? -3.15 : -3.1) - horizonDrop + finalRise + pointerY * 0.1,
          0.04
        );

        planetMesh.rotation.y = t * 0.032;
        ringMesh.rotation.z = 0.24 + t * 0.008;
        stars.rotation.y = t * 0.006 + pointerX * 0.02;
        stars.rotation.x = pointerY * 0.015;
        if (skyMesh) {
          skyMesh.position.x = camera.position.x * 0.6;
          skyMesh.position.y = camera.position.y * 0.6;
        }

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

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ opacity: canvasOpacity, transition: 'opacity 400ms ease' }}
      className="pointer-events-none fixed inset-0 z-0 h-[100dvh] w-screen"
    />
  );
}
