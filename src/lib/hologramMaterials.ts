import type * as ThreeTypes from 'three';

/**
 * Generates an in-memory equirectangular studio reflection map for metallic
 * architectural frames and translucent holographic glass panels (0 KB network cost).
 */
export function createHoloStudioEnv(THREE: typeof ThreeTypes, isDark: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    if (isDark) {
      grad.addColorStop(0.0, '#030712');
      grad.addColorStop(0.26, '#071526');
      grad.addColorStop(0.44, '#00e5ff');
      grad.addColorStop(0.49, '#ffffff');
      grad.addColorStop(0.56, '#4169e1');
      grad.addColorStop(0.75, '#0b1628');
      grad.addColorStop(1.0, '#030712');
    } else {
      grad.addColorStop(0.0, '#e2edf8');
      grad.addColorStop(0.35, '#ffffff');
      grad.addColorStop(0.52, '#78e8ff');
      grad.addColorStop(0.75, '#b8cde6');
      grad.addColorStop(1.0, '#dce6f2');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Custom GLSL Fresnel + Animated Scanline Holographic Glass ShaderMaterial.
 * Produces transparent cyan/violet glass panes with glowing beveled rim edges.
 */
export function createHoloGlassShaderMaterial(
  THREE: typeof ThreeTypes,
  options?: {
    primaryColor?: number;
    edgeColor?: number;
    opacity?: number;
    scanIntensity?: number;
  }
) {
  const primary = new THREE.Color(options?.primaryColor ?? 0x071526);
  const edge = new THREE.Color(options?.edgeColor ?? 0x00e5ff);

  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: primary },
      uEdgeColor: { value: edge },
      uOpacity: { value: options?.opacity ?? 0.34 },
      uScanIntensity: { value: options?.scanIntensity ?? 0.14 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalWorld = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uEdgeColor;
      uniform float uOpacity;
      uniform float uScanIntensity;
      varying vec2 vUv;
      varying vec3 vNormalWorld;
      varying vec3 vViewDir;
      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalWorld), normalize(vViewDir))), 2.2);
        float borderX = smoothstep(0.0, 0.032, vUv.x) * (1.0 - smoothstep(0.968, 1.0, vUv.x));
        float borderY = smoothstep(0.0, 0.045, vUv.y) * (1.0 - smoothstep(0.955, 1.0, vUv.y));
        float rimMask = 1.0 - (borderX * borderY);
        float scan = sin(vUv.y * 120.0 - uTime * 2.2) * 0.5 + 0.5;
        float sweep = exp(-pow((vUv.y - fract(uTime * 0.18)) * 9.0, 2.0));
        vec3 col = mix(uBaseColor, uEdgeColor, clamp(fresnel * 0.72 + rimMask * 0.92 + sweep * 0.25, 0.0, 1.0));
        col += uEdgeColor * (scan * uScanIntensity + rimMask * 0.45);
        float alpha = clamp(uOpacity + rimMask * 0.58 + fresnel * 0.28 + sweep * 0.12, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Generates crisp CanvasTexture telemetry inside floating holographic screens.
 */
export function createHoloPanelScreenTexture(
  THREE: typeof ThreeTypes,
  options: {
    code: string;
    title: string;
    subtitle: string;
    accentHex: string;
    metricLabel: string;
    bars?: readonly number[];
  }
) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, 512, 320);

  // Translucent Obsidian Navy glass interior
  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, 'rgba(7, 21, 38, 0.88)');
  bg.addColorStop(1, 'rgba(3, 7, 18, 0.92)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Micro architectural grid
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.09)';
  ctx.lineWidth = 1;
  for (let x = 24; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
    ctx.stroke();
  }
  for (let y = 24; y < 320; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Top Header Strip
  ctx.fillStyle = options.accentHex;
  ctx.fillRect(24, 24, 68, 4);
  ctx.font = '600 15px ui-monospace, monospace';
  ctx.fillStyle = '#78e8ff';
  ctx.fillText(options.code, 24, 52);

  // Title & Subtitle
  ctx.font = '700 28px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(options.title, 24, 96);

  ctx.font = '500 16px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#d5dce8';
  ctx.fillText(options.subtitle.slice(0, 48), 24, 128);

  // Abstract Telemetry Waveform / Bars
  const bars = options.bars ?? [0.42, 0.68, 0.56, 0.86, 0.72, 0.94, 0.64, 0.88];
  const barW = 34;
  bars.forEach((val, idx) => {
    const bx = 28 + idx * (barW + 16);
    const bh = Math.round(val * 86);
    const by = 248 - bh;
    const barGrad = ctx.createLinearGradient(0, by, 0, 248);
    barGrad.addColorStop(0, options.accentHex);
    barGrad.addColorStop(1, 'rgba(65, 105, 225, 0.22)');
    ctx.fillStyle = barGrad;
    ctx.fillRect(bx, by, barW, bh);
  });

  // Footer Metric
  ctx.font = '600 15px ui-monospace, monospace';
  ctx.fillStyle = '#78e8ff';
  ctx.fillText(options.metricLabel, 24, 290);

  // Neon cyan inner bevel frame
  ctx.strokeStyle = options.accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 504, 312);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
