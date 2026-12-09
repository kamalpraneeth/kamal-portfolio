'use client';

import React, { useEffect, useRef, useState } from 'react';
import type * as ThreeNS from 'three';
import type { ThemeMode } from './ThemeProvider';
import { useWebGLSupport } from '@/lib/webgl';

interface HeroCardSpec {
  title: string;
  tag: string;
  screenshotUrl: string;
  stats: string;
  caption: string;
  accentHex: string;
  rimColor: number;
  x: number;
  z: number;
  rotY: number;
}

const HERO_PROJECT_CARDS: readonly HeroCardSpec[] = [
  {
    title: 'PREDICTIQ',
    tag: '(AI/ML & Cloud)',
    screenshotUrl: '/assets/projects/predictiq/01-executive-overview.webp',
    stats: '0.8391 AUC  ·  62 DAX  ·  39 AWS Res',
    caption: 'Predictive churn, SHAP attribution & Power BI analytics.',
    accentHex: '#00e5ff',
    rimColor: 0x00e5ff,
    x: -1.48,
    z: 0.42,
    rotY: 0.04,
  },
  {
    title: 'EKIA',
    tag: '(Agentic RAG)',
    screenshotUrl: '/assets/projects/ekia/01-overview.webp',
    stats: '15/15 Eval  ·  88% Cov  ·  4-Tier ACL',
    caption: 'Permission-aware pgvector HNSW + LangGraph synthesis.',
    accentHex: '#a78bfa',
    rimColor: 0x8b5cf6,
    x: 1.24,
    z: 0.36,
    rotY: 0.0,
  },
  {
    title: 'SERVICENOW AIOPS',
    tag: '(ITSM)',
    screenshotUrl: '/assets/projects/servicenow/01-aiops-portal.webp',
    stats: '3-Tier Routing  ·  HITL Audit Trail',
    caption: 'Scoped x_snc_ai_ops classification & governance portal.',
    accentHex: '#78e8ff',
    rimColor: 0x4169e1,
    x: 3.94,
    z: 0.24,
    rotY: -0.05,
  },
];

function createProjectFaceTexture(
  THREE: typeof ThreeNS,
  spec: HeroCardSpec,
  screenshotImg: HTMLImageElement | null
): ThreeNS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 540;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 540);
  const bg = ctx.createLinearGradient(0, 0, 0, 540);
  bg.addColorStop(0, 'rgba(7, 21, 38, 0.92)');
  bg.addColorStop(1, 'rgba(3, 7, 18, 0.95)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 540);

  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 512, 62);
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText(spec.title, 22, 39);
  const titleW = ctx.measureText(spec.title).width;
  ctx.font = '500 18px system-ui, sans-serif';
  ctx.fillStyle = spec.accentHex;
  ctx.fillText(` ${spec.tag}`, 24 + titleW, 39);

  ctx.fillStyle = 'rgba(213,220,232,0.55)';
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.fillText('···', 462, 38);

  const imgX = 20;
  const imgY = 78;
  const imgW = 472;
  const imgH = 266;
  ctx.fillStyle = '#030712';
  ctx.fillRect(imgX, imgY, imgW, imgH);
  if (screenshotImg) {
    ctx.drawImage(screenshotImg, imgX, imgY, imgW, imgH);
  }
  ctx.strokeStyle = spec.accentHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(imgX, imgY, imgW, imgH);

  ctx.fillStyle = 'rgba(0, 229, 255, 0.1)';
  ctx.fillRect(20, 360, 472, 42);
  ctx.font = '700 16px ui-monospace, monospace';
  ctx.fillStyle = spec.accentHex;
  ctx.fillText(spec.stats, 30, 387);

  ctx.font = '700 21px system-ui, sans-serif';
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText('Personal Project · Verified Engine', 20, 442);

  ctx.font = '400 17px system-ui, sans-serif';
  ctx.fillStyle = '#cbd9ea';
  const words = spec.caption.split(' ');
  let line1 = '';
  let line2 = '';
  for (const w of words) {
    if ((line1 + ' ' + w).length < 44) line1 += (line1 ? ' ' : '') + w;
    else line2 += (line2 ? ' ' : '') + w;
  }
  ctx.fillText(line1, 20, 476);
  if (line2) ctx.fillText(line2, 20, 502);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCodeTerminalTexture(THREE: typeof ThreeNS): ThreeNS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 560;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgba(5, 11, 22, 0.94)';
  ctx.fillRect(0, 0, 480, 560);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 480, 44);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 15px ui-monospace, monospace';
  ctx.fillText('ekia_graph.py · langgraph', 20, 27);

  const lines = [
    ['from ', '#8b5cf6', 'langgraph.graph import StateGraph', '#e2e8f0'],
    ['', '#e2e8f0', '', '#e2e8f0'],
    ['async def ', '#00e5ff', 'retrieve_hybrid(state):', '#78e8ff'],
    ['  acl = ', '#cbd5e1', 'sql_clearance(state.role)', '#34d399'],
    ['  vec = ', '#cbd5e1', 'gemini_embed_768d(state.q)', '#00e5ff'],
    ['  hits = ', '#cbd5e1', 'pgvector_hnsw_rrf(vec, acl)', '#e2e8f0'],
    ['  return ', '#8b5cf6', 'cite_sources(hits)', '#78e8ff'],
    ['', '#e2e8f0', '', '#e2e8f0'],
    ['# PredictIQ Terraform AWS Validation', '#64748b', '', '#64748b'],
    ['resource ', '#00e5ff', '"aws_db_instance" "pg16" {', '#e2e8f0'],
    ['  engine = ', '#cbd5e1', '"postgres"  # 39 res OK', '#34d399'],
    ['  destroy_state = ', '#cbd5e1', '"0_orphans"', '#78e8ff'],
    ['}', '#e2e8f0', '', '#e2e8f0'],
  ];

  ctx.font = '500 16px ui-monospace, monospace';
  lines.forEach(([k, kc, rest, rc], idx) => {
    const y = 84 + idx * 34;
    ctx.fillStyle = kc;
    ctx.fillText(k, 22, y);
    const kw = ctx.measureText(k).width;
    ctx.fillStyle = rc;
    ctx.fillText(rest, 22 + kw, y);
  });

  ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 476, 556);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createHorizonGlowTexture(THREE: typeof ThreeNS): ThreeNS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
  grad.addColorStop(0, 'rgba(120, 232, 255, 0.42)');
  grad.addColorStop(0.38, 'rgba(0, 229, 255, 0.14)');
  grad.addColorStop(0.7, 'rgba(65, 105, 225, 0.05)');
  grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function StaticHoloBackdrop({ theme }: { theme: ThemeMode }) {
  const isDark = theme === 'dark';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500"
      style={{
        background: isDark
          ? 'radial-gradient(ellipse 80% 60% at 50% 42%, rgba(0, 229, 255, 0.12) 0%, rgba(65, 105, 225, 0.1) 48%, #030712 100%)'
          : 'radial-gradient(ellipse 80% 60% at 50% 42%, rgba(2, 132, 199, 0.12) 0%, rgba(65, 105, 225, 0.07) 48%, #f1f6fb 100%)',
      }}
    />
  );
}

/**
 * Environment 01 Holographic Hero Engine:
 * Blender-authored hero-chamber.glb rounded beveled glass slab + tubular neon cyan/violet rims,
 * real Physical transmission/iridescence materials, controlled HDR selective UnrealBloomPass,
 * authentic project UI screenshots, syntax-highlighted terminal, neural constellation web,
 * and automatic scroll-fade isolation past the Identity Chamber.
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

    const bootTimer = globalThis.setTimeout(() => {
      if (disposed || !hostRef.current) return;

      Promise.all([
        import('three'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
        import('three/examples/jsm/environments/RoomEnvironment.js'),
        import('three/examples/jsm/postprocessing/EffectComposer.js'),
        import('three/examples/jsm/postprocessing/RenderPass.js'),
        import('three/examples/jsm/postprocessing/UnrealBloomPass.js'),
        import('three/examples/jsm/postprocessing/OutputPass.js'),
      ]).then(
        ([
          THREE,
          { GLTFLoader },
          { RoomEnvironment },
          { EffectComposer },
          { RenderPass },
          { UnrealBloomPass },
          { OutputPass },
        ]) => {
          if (disposed || !hostRef.current) return;

          const w = window.innerWidth;
          const h = window.innerHeight;
          const isMobile = w < 768;
          const isDark = theme === 'dark';

          let renderer: ThreeNS.WebGLRenderer;
          try {
            renderer = new THREE.WebGLRenderer({
              antialias: !isMobile,
              alpha: true,
              powerPreference: 'high-performance',
            });
          } catch {
            setWebglReady(false);
            return;
          }

          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.1 : 1.5));
          renderer.setSize(w, h);
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = isDark ? 1.04 : 0.94;
          renderer.domElement.style.display = 'block';
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          renderer.domElement.style.pointerEvents = 'none';
          hostRef.current.innerHTML = '';
          hostRef.current.appendChild(renderer.domElement);

          const scene = new THREE.Scene();
          scene.background = new THREE.Color(isDark ? 0x030712 : 0xf1f6fb);

          const pmrem = new THREE.PMREMGenerator(renderer);
          const roomEnv = pmrem.fromScene(new RoomEnvironment(), 0.04);
          scene.environment = roomEnv.texture;
          scene.environmentIntensity = isDark ? 0.32 : 0.55;

          const camera = new THREE.PerspectiveCamera(42, w / Math.max(1, h), 0.1, 80);
          camera.position.set(0, 0.05, isMobile ? 23.6 : 12.2);
          camera.lookAt(0, 0, 0);

          const keyLight = new THREE.DirectionalLight(0xffffff, 0.78);
          keyLight.position.set(-5, -3, 7);
          scene.add(keyLight);

          const cyanRimLight = new THREE.PointLight(0x00e5ff, 3.0, 22);
          cyanRimLight.position.set(2.5, -2.5, 3.5);
          scene.add(cyanRimLight);

          const violetRimLight = new THREE.PointLight(0x8b5cf6, 2.8, 18);
          violetRimLight.position.set(4.5, 1.8, 2.5);
          scene.add(violetRimLight);

          const composer = new EffectComposer(renderer);
          composer.addPass(new RenderPass(scene, camera));
          const bloom = new UnrealBloomPass(
            new THREE.Vector2(w, h),
            isMobile ? 0.22 : 0.28,
            0.28,
            0.94
          );
          composer.addPass(bloom);
          composer.addPass(new OutputPass());

          const holoMaster = new THREE.Group();
          holoMaster.rotation.y = isMobile ? -0.04 : -0.16;
          holoMaster.rotation.x = 0.02;
          holoMaster.rotation.z = isMobile ? 0 : 0.02;
          holoMaster.position.set(isMobile ? 0 : 0.3, isMobile ? -1.82 : 0.08, 0);
          scene.add(holoMaster);

          const auraTex = createHorizonGlowTexture(THREE);
          const auraMat = new THREE.MeshBasicMaterial({
            map: auraTex,
            transparent: true,
            opacity: isDark ? 0.62 : 0.25,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          });
          const auraSprite = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), auraMat);
          auraSprite.position.set(3.4, -2.4, -1.6);
          holoMaster.add(auraSprite);

          const starPositions = new Float32Array((isMobile ? 120 : 220) * 3);
          for (let i = 0; i < starPositions.length / 3; i++) {
            starPositions[i * 3] = (Math.random() - 0.5) * 26;
            starPositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
            starPositions[i * 3 + 2] = -3.5 - Math.random() * 8;
          }
          const starGeo = new THREE.BufferGeometry();
          starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
          const starCloud = new THREE.Points(
            starGeo,
            new THREE.PointsMaterial({
              color: isDark ? 0x78e8ff : 0x0284c7,
              size: 0.05,
              transparent: true,
              opacity: isDark ? 0.52 : 0.22,
            })
          );
          scene.add(starCloud);

          const netNodes: ThreeNS.Vector3[] = [];
          const netCoords = [
            [-5.6, 2.4, -0.5], [-4.4, 1.7, -0.4], [-5.2, 0.4, -0.5], [-3.4, 2.7, -0.35],
            [-2.6, 0.9, -0.4], [-3.8, -2.1, -0.3], [-5.2, -2.8, -0.4], [0.2, 2.9, -0.4],
            [1.8, -1.8, -0.2], [3.6, 2.5, -0.4], [4.9, 1.5, -0.35], [5.4, -0.2, -0.45],
            [4.4, -1.9, -0.35],
          ];
          netCoords.forEach(([x, y, z]) => netNodes.push(new THREE.Vector3(x, y, z)));

          const netLinePos: number[] = [];
          const netLineColors: number[] = [];
          const cyanC = new THREE.Color(0x00e5ff);
          const violetC = new THREE.Color(0x8b5cf6);
          for (let i = 0; i < netNodes.length; i++) {
            for (let j = i + 1; j < netNodes.length; j++) {
              if (netNodes[i].distanceTo(netNodes[j]) < 3.7) {
                netLinePos.push(
                  netNodes[i].x, netNodes[i].y, netNodes[i].z,
                  netNodes[j].x, netNodes[j].y, netNodes[j].z
                );
                const c = (i + j) % 2 === 0 ? cyanC : violetC;
                netLineColors.push(c.r, c.g, c.b, c.r, c.g, c.b);
              }
            }
          }
          const netGeo = new THREE.BufferGeometry();
          netGeo.setAttribute('position', new THREE.Float32BufferAttribute(netLinePos, 3));
          netGeo.setAttribute('color', new THREE.Float32BufferAttribute(netLineColors, 3));
          holoMaster.add(
            new THREE.LineSegments(
              netGeo,
              new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.44 })
            )
          );
          const netPtsGeo = new THREE.BufferGeometry().setFromPoints(netNodes);
          holoMaster.add(
            new THREE.Points(
              netPtsGeo,
              new THREE.PointsMaterial({ color: 0x00e5ff, size: 0.16, transparent: true, opacity: 0.9 })
            )
          );

          const texLoader = new THREE.TextureLoader();
          const disposables: Array<{ dispose: () => void }> = [auraTex, starGeo, netGeo, netPtsGeo];
          const cardGroups: Array<{ g: ThreeNS.Group; baseY: number; phase: number }> = [];

          const loader = new GLTFLoader();
          loader.load('/models/hero-chamber.glb', (gltf) => {
            if (disposed) return;

            const pickGeo = (name: string) => {
              const obj = gltf.scene.getObjectByName(name) as ThreeNS.Mesh | undefined;
              return obj?.geometry ? obj.geometry.clone() : undefined;
            };

            const chamberGeo = pickGeo('HeroChamberGlass') ?? new THREE.BoxGeometry(12.0, 8.0, 0.08);
            const chamberRimGeo = pickGeo('HeroChamberRim');
            const podGeo = pickGeo('ProjectGlassPod') ?? new THREE.BoxGeometry(2.48, 2.58, 0.22);
            const podRimGeo = pickGeo('ProjectGlassRim');
            const codeGeo = pickGeo('CodeTerminalSlab') ?? new THREE.BoxGeometry(2.68, 3.08, 0.14);
            const codeRimGeo = pickGeo('CodeTerminalRim');
            const miniGeo = pickGeo('MiniPreviewPod') ?? new THREE.BoxGeometry(1.24, 0.88, 0.08);

            // Matte Smoked Holographic Physical Glass Backdrop (eliminates bright specular hotspot behind name)
            const masterGlassMat = new THREE.MeshPhysicalMaterial({
              color: isDark ? 0x050e1c : 0xe2edf8,
              metalness: 0.04,
              roughness: 0.54,
              transmission: 0.35,
              thickness: 0.3,
              ior: 1.44,
              clearcoat: 0.12,
              iridescence: 0.18,
              transparent: true,
              opacity: isDark ? 0.86 : 0.72,
            });
            const masterMesh = new THREE.Mesh(chamberGeo, masterGlassMat);
            masterMesh.position.z = -0.14;
            holoMaster.add(masterMesh);

            if (chamberRimGeo) {
              const masterRimMat = new THREE.MeshStandardMaterial({
                color: 0x00c8eb,
                emissive: 0x00e5ff,
                emissiveIntensity: 1.32,
                toneMapped: false,
                roughness: 0.2,
              });
              const rimMesh = new THREE.Mesh(chamberRimGeo, masterRimMat);
              rimMesh.position.z = -0.08;
              holoMaster.add(rimMesh);
            }

            HERO_PROJECT_CARDS.forEach((spec, idx) => {
              const cardGroup = new THREE.Group();
              const cardBaseY = -0.25;
              cardGroup.position.set(spec.x, cardBaseY, spec.z);
              cardGroup.rotation.y = spec.rotY;

              const bodyMat = new THREE.MeshPhysicalMaterial({
                color: 0x071526,
                roughness: 0.18,
                metalness: 0.05,
                transmission: 0.58,
                thickness: 0.65,
                ior: 1.48,
                iridescence: 0.5,
                clearcoat: 0.75,
                transparent: true,
                opacity: 0.88,
              });
              cardGroup.add(new THREE.Mesh(podGeo, bodyMat));

              if (podRimGeo) {
                const rimMat = new THREE.MeshStandardMaterial({
                  color: spec.rimColor,
                  emissive: spec.rimColor,
                  emissiveIntensity: 1.4,
                  toneMapped: false,
                  roughness: 0.2,
                });
                const rMesh = new THREE.Mesh(podRimGeo, rimMat);
                rMesh.position.z = 0.09;
                cardGroup.add(rMesh);
              }

              const img = new Image();
              img.src = spec.screenshotUrl;
              img.onload = () => {
                if (disposed) return;
                const faceTex = createProjectFaceTexture(THREE, spec, img);
                disposables.push(faceTex);
                const facePlane = new THREE.Mesh(
                  new THREE.PlaneGeometry(2.36, 2.44),
                  new THREE.MeshBasicMaterial({ map: faceTex, transparent: true, opacity: 0.96 })
                );
                facePlane.position.z = 0.138;
                cardGroup.add(facePlane);
              };

              holoMaster.add(cardGroup);
              cardGroups.push({ g: cardGroup, baseY: cardBaseY, phase: idx * 1.1 });
            });

            const codeGroup = new THREE.Group();
            codeGroup.position.set(-4.35, -0.45, 0.88);
            codeGroup.rotation.y = 0.18;
            codeGroup.add(
              new THREE.Mesh(
                codeGeo,
                new THREE.MeshPhysicalMaterial({
                  color: 0x030712,
                  roughness: 0.22,
                  metalness: 0.2,
                  clearcoat: 0.8,
                  transparent: true,
                  opacity: 0.92,
                })
              )
            );
            if (codeRimGeo) {
              const cRim = new THREE.Mesh(
                codeRimGeo,
                new THREE.MeshStandardMaterial({
                  color: 0x4169e1,
                  emissive: 0x00e5ff,
                  emissiveIntensity: 1.3,
                  toneMapped: false,
                })
              );
              cRim.position.z = 0.05;
              codeGroup.add(cRim);
            }
            const codeTex = createCodeTerminalTexture(THREE);
            disposables.push(codeTex);
            const codeFace = new THREE.Mesh(
              new THREE.PlaneGeometry(2.54, 2.94),
              new THREE.MeshBasicMaterial({ map: codeTex, transparent: true })
            );
            codeFace.position.z = 0.088;
            codeGroup.add(codeFace);
            holoMaster.add(codeGroup);

            const miniScreenshots = [
              '/assets/projects/predictiq/06-powerbi-executive.webp',
              '/assets/projects/ai-support/01-intake.webp',
              '/assets/projects/p2p-payroll/01-ledger-console.webp',
            ];
            miniScreenshots.forEach((shotUrl, idx) => {
              const mG = new THREE.Group();
              mG.position.set(-1.35 + idx * 1.42, -2.55, 0.18);
              mG.add(
                new THREE.Mesh(
                  miniGeo,
                  new THREE.MeshPhysicalMaterial({
                    color: 0x071526,
                    roughness: 0.22,
                    transmission: 0.4,
                    transparent: true,
                    opacity: 0.9,
                  })
                )
              );
              const sTex = texLoader.load(shotUrl);
              sTex.colorSpace = THREE.SRGBColorSpace;
              disposables.push(sTex);
              const sMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(1.12, 0.76),
                new THREE.MeshBasicMaterial({
                  map: sTex,
                  color: idx === 0 ? 0xa3bfd9 : 0xffffff,
                  toneMapped: true,
                })
              );
              sMesh.position.z = 0.055;
              mG.add(sMesh);
              holoMaster.add(mG);
            });
          });

          let pX = 0;
          let pY = 0;
          let sX = 0;
          let sY = 0;
          let visible = !document.hidden;
          let lastInteractionMs = performance.now();
          let lastRenderMs = 0;
          let lastRenderDurationMs = 4;

          const onPointer = (e: PointerEvent) => {
            lastInteractionMs = performance.now();
            pX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
            pY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
          };

          const onScroll = () => {
            lastInteractionMs = performance.now();
          };

          const onResize = () => {
            const nw = window.innerWidth;
            const nh = window.innerHeight;
            const mob = nw < 768;
            camera.aspect = nw / Math.max(1, nh);
            camera.updateProjectionMatrix();
            camera.position.z = mob ? 23.6 : 12.2;
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mob ? 1.1 : 1.5));
            renderer.setSize(nw, nh);
            composer.setSize(nw, nh);
          };

          const onVis = () => {
            visible = !document.hidden;
          };

          const onContextLost = (e: Event) => {
            e.preventDefault();
            cancelAnimationFrame(rafId);
          };

          window.addEventListener('pointermove', onPointer, { passive: true });
          window.addEventListener('scroll', onScroll, { passive: true });
          window.addEventListener('resize', onResize, { passive: true });
          document.addEventListener('visibilitychange', onVis);
          renderer.domElement.addEventListener('webglcontextlost', onContextLost);

          const start = performance.now();
          const animate = () => {
            if (disposed) return;
            rafId = requestAnimationFrame(animate);
            if (!visible) return;

            const now = performance.now();
            const isInteractiveBurst = now - lastInteractionMs < 900;
            const adaptiveCooldown =
              lastRenderDurationMs > 16
                ? Math.min(260, lastRenderDurationMs * 5.0)
                : isInteractiveBurst
                  ? 16
                  : 36;
            if (now - lastRenderMs < adaptiveCooldown) return;
            lastRenderMs = now;

            const heroOut = Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.65));
            const mob = window.innerWidth < 768;
            holoMaster.visible = heroOut < 0.98;

            const t = (now - start) * 0.001;
            sX += (pX - sX) * 0.06;
            sY += (pY - sY) * 0.06;

            if (holoMaster.visible) {
              holoMaster.rotation.y = (mob ? -0.04 : -0.16) + sX * 0.04;
              holoMaster.rotation.x = 0.02 - sY * 0.03;
              holoMaster.position.set(
                mob ? 0 : 0.3,
                (mob ? -1.82 : 0.08) + heroOut * 4.5,
                -heroOut * 5.0
              );

              cardGroups.forEach((c) => {
                c.g.position.y = c.baseY + Math.sin(t * 1.1 + c.phase) * 0.045;
              });
            }

            starCloud.rotation.y = t * 0.008;
            const rStart = performance.now();
            composer.render();
            lastRenderDurationMs = lastRenderDurationMs * 0.6 + (performance.now() - rStart) * 0.4;
          };
          animate();

          cleanup = () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', onPointer);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', onVis);
            renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
            disposables.forEach((d) => d.dispose());
            roomEnv.dispose();
            pmrem.dispose();
            composer.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode) {
              renderer.domElement.parentNode.removeChild(renderer.domElement);
            }
          };
        }
      );
    }, 90);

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
