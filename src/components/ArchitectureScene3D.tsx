'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import type { ArchNodeKind, ArchitectureGraph } from '@/data/portfolio';
import { disposeRendererSafely, getQualityPreset } from '@/lib/webgl';
import { usePortfolioPrefs, type ThemeMode } from './ThemeProvider';

function createLabelSpriteTexture(
  THREE: typeof ThreeNS,
  text: string,
  selected: boolean,
  isDark: boolean
) {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 76;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = selected
    ? isDark
      ? '#071526'
      : '#0f172a'
    : isDark
      ? 'rgba(3, 7, 18, 0.9)'
      : 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = selected ? '#00e5ff' : 'rgba(0, 229, 255, 0.35)';
  ctx.lineWidth = selected ? 3 : 2;

  const r = 12;
  const x = 4;
  const y = 4;
  const w = canvas.width - 8;
  const h = canvas.height - 8;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = selected ? '#ffffff' : isDark ? '#d5dce8' : '#0f172a';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 22), canvas.width / 2, canvas.height / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function tierYForKind(kind: ArchNodeKind, exploded: boolean): number {
  const spread = exploded ? 1.65 : 0.44;
  switch (kind) {
    case 'service':
      return spread;
    case 'ai':
      return 0.06;
    case 'database':
    case 'infra':
    default:
      return -spread;
  }
}

/**
 * Environment 05 Three.js Canvas — Exploded Multilayer Architecture Viewer
 * Uses Blender arch-kit.glb (beveled transparent platform slabs, flanged database canisters,
 * chamfered AI core cubes) + physical acrylic glass reflection + animated orbital traces.
 */
export default function ArchitectureScene3D({
  graph,
  selectedNodeId,
  onSelectNode,
  theme,
  active,
  exploded,
  paused,
  zoomResetSignal,
}: {
  graph: ArchitectureGraph;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  theme: ThemeMode;
  active: boolean;
  exploded: boolean;
  paused: boolean;
  zoomResetSignal: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { resolvedQuality } = usePortfolioPrefs();
  const selectedRef = useRef(selectedNodeId);
  const stateRef = useRef({ active, exploded, paused });
  const onSelectRef = useRef(onSelectNode);

  useEffect(() => {
    selectedRef.current = selectedNodeId;
  }, [selectedNodeId]);

  useEffect(() => {
    stateRef.current = { active, exploded, paused };
  }, [active, exploded, paused]);

  useEffect(() => {
    onSelectRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let inView = false;
    let booted = false;
    let teardownTimer: ReturnType<typeof setTimeout> | undefined;
    let cleanup: (() => void) | null = null;
    const preset = getQualityPreset(resolvedQuality);

    const bootWebGL = () => {
      if (booted || disposed) return;
      booted = true;
      Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
        import('three/examples/jsm/loaders/GLTFLoader.js'),
      ]).then(([THREE, { OrbitControls }, { GLTFLoader }]) => {
        if (disposed || !containerRef.current) return;

        const width = container.clientWidth || 640;
        const height = container.clientHeight || 420;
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
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.add(new THREE.HemisphereLight(0x78e8ff, 0x071526, isDark ? 1.15 : 0.95));

        const camera = new THREE.PerspectiveCamera(44, width / Math.max(1, height), 0.1, 70);
        camera.position.set(1.2, 2.9, 10.2);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.enablePan = false;
        controls.minDistance = 5.6;
        controls.maxDistance = 15.0;

        scene.add(new THREE.DirectionalLight(0xffffff, 1.8).translateX(4).translateY(6).translateZ(5));
        scene.add(new THREE.PointLight(0x8b5cf6, 4.0, 20).translateY(2.2));
        scene.add(new THREE.PointLight(0x00e5ff, 3.6, 18).translateY(-2.0));

        const tierSpecs = [
          { yKind: 'service' as ArchNodeKind, color: 0x00e5ff },
          { yKind: 'ai' as ArchNodeKind, color: 0x8b5cf6 },
          { yKind: 'infra' as ArchNodeKind, color: 0x4169e1 },
        ];
        const glassPlatforms: Array<{
          mesh: ThreeNS.Mesh;
          edge: ThreeNS.LineSegments;
          kind: ArchNodeKind;
          currentY: number;
        }> = [];
        const nodeMeshes: Array<{
          id: string;
          kind: ArchNodeKind;
          baseX: number;
          baseZ: number;
          currentY: number;
          group: ThreeNS.Group;
          hitMesh: ThreeNS.Mesh;
          ringMat: ThreeNS.MeshBasicMaterial;
        }> = [];
        const texturesToDispose: ThreeNS.CanvasTexture[] = [];
        const posLookup = new Map<string, ThreeNS.Vector3>();

        // Pre-seed posLookup cleanly so edges track immediately
        graph.nodes.forEach((n) => {
          const y0 = tierYForKind(n.kind, true);
          posLookup.set(n.id, new THREE.Vector3(n.pos3d[0], y0, n.pos3d[2] * 1.15));
        });

        const loader = new GLTFLoader();
        loader.load('/models/arch-kit.glb', (gltf) => {
          if (disposed) return;

          const pickGeo = (name: string) => {
            const o = gltf.scene.getObjectByName(name) as ThreeNS.Mesh | undefined;
            return o?.geometry ? o.geometry.clone() : undefined;
          };

          const slabGeo = pickGeo('ArchPlatformSlab') ?? new THREE.BoxGeometry(7.2, 0.1, 4.4);
          const dbGeo = pickGeo('ArchDatabaseCanister') ?? new THREE.CylinderGeometry(0.34, 0.34, 0.62, 20);
          const aiGeo = pickGeo('ArchAiCube') ?? new THREE.BoxGeometry(0.62, 0.62, 0.62);

          tierSpecs.forEach((tier) => {
            const pMat = new THREE.MeshPhysicalMaterial({
              color: isDark ? 0x071526 : 0xdbeafe,
              emissive: tier.color,
              emissiveIntensity: 0.14,
              roughness: 0.14,
              metalness: 0.1,
              transmission: 0.62,
              thickness: 0.35,
              clearcoat: 0.9,
              transparent: true,
              opacity: 0.78,
            });
            const slab = new THREE.Mesh(slabGeo, pMat);
            slab.scale.set(1.32, 1, 1.0);
            const edge = new THREE.LineSegments(
              new THREE.EdgesGeometry(slabGeo),
              new THREE.LineBasicMaterial({ color: tier.color, transparent: true, opacity: 0.85 })
            );
            edge.scale.set(1.32, 1, 1.0);
            const y0 = tierYForKind(tier.yKind, true);
            slab.position.y = y0 - 0.35;
            edge.position.y = y0 - 0.35;
            scene.add(slab);
            scene.add(edge);
            glassPlatforms.push({ mesh: slab, edge, kind: tier.yKind, currentY: y0 });
          });

          graph.nodes.forEach((node) => {
            const group = new THREE.Group();
            const y0 = tierYForKind(node.kind, true);
            const [bx, , bz] = node.pos3d;
            group.position.set(bx, y0, bz * 1.15);
            posLookup.set(node.id, group.position);

            const colHex = new THREE.Color(node.color).getHex();
            const primaryGeo =
              node.kind === 'database'
                ? dbGeo
                : node.kind === 'ai'
                  ? aiGeo
                  : node.kind === 'infra'
                    ? new THREE.CylinderGeometry(0.38, 0.42, 0.28, 6)
                    : new THREE.OctahedronGeometry(0.38, 0);

            const coreMat = new THREE.MeshPhysicalMaterial({
              color: colHex,
              emissive: colHex,
              emissiveIntensity: 0.48,
              roughness: 0.18,
              metalness: 0.6,
              clearcoat: 0.8,
              transparent: true,
              opacity: 0.9,
            });
            const core = new THREE.Mesh(primaryGeo, coreMat);
            group.add(core);

            group.add(
              new THREE.LineSegments(
                new THREE.EdgesGeometry(primaryGeo),
                new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })
              )
            );

            const ringMat = new THREE.MeshBasicMaterial({
              color: colHex,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.65,
            });
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.56, 32), ringMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.y = -0.26;
            group.add(ring);

            const tex = createLabelSpriteTexture(THREE, node.label, node.id === selectedRef.current, isDark);
            if (tex) {
              texturesToDispose.push(tex);
              const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
              sprite.scale.set(2.05, 0.46, 1);
              sprite.position.set(0, 0.7, 0);
              group.add(sprite);
            }

            scene.add(group);
            nodeMeshes.push({
              id: node.id,
              kind: node.kind,
              baseX: bx,
              baseZ: bz * 1.15,
              currentY: y0,
              group,
              hitMesh: core,
              ringMat,
            });
          });
        });

        const edgeLinks: Array<{
          fromId: string;
          toId: string;
          lineGeo: ThreeNS.BufferGeometry;
          lineMat: ThreeNS.LineBasicMaterial;
          pulse: ThreeNS.Mesh;
          offset: number;
        }> = [];
        const pulseGeo = new THREE.SphereGeometry(0.068, 8, 8);
        const pulseMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });

        graph.edges.forEach(([fromId, toId], idx) => {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(),
            new THREE.Vector3(),
          ]);
          const lineMat = new THREE.LineBasicMaterial({
            color: isDark ? 0x00e5ff : 0x0284c7,
            transparent: true,
            opacity: 0.48,
          });
          scene.add(new THREE.Line(lineGeo, lineMat));
          const pulse = new THREE.Mesh(pulseGeo, pulseMat);
          scene.add(pulse);
          edgeLinks.push({ fromId, toId, lineGeo, lineMat, pulse, offset: (idx * 0.21) % 1 });
        });

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        const handleClick = (e: MouseEvent) => {
          const rect = renderer.domElement.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(
            nodeMeshes.map((n) => n.hitMesh),
            false
          );
          if (hits.length > 0) {
            const found = nodeMeshes.find((n) => n.hitMesh === hits[0].object);
            if (found) onSelectRef.current(found.id);
          }
        };
        renderer.domElement.addEventListener('click', handleClick);

        const ro = new ResizeObserver(() => {
          if (!containerRef.current) return;
          const nw = containerRef.current.clientWidth || 640;
          const nh = containerRef.current.clientHeight || 420;
          camera.aspect = nw / Math.max(1, nh);
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        });
        ro.observe(container);

        let elapsed = 0;
        let lastMs = performance.now();
        let lastFrameMs = 0;

        const animate = () => {
          if (disposed || !booted) return;
          rafId = requestAnimationFrame(animate);
          const now = performance.now();
          if ((!inView && !stateRef.current.active) || now - lastFrameMs < preset.frameIntervalMs) return;
          lastFrameMs = now;
          const dt = Math.min(0.05, (now - lastMs) * 0.001);
          lastMs = now;

          const st = stateRef.current;
          if (st.active && !st.paused) elapsed += dt;

          glassPlatforms.forEach((p) => {
            const targetY = tierYForKind(p.kind, st.exploded);
            p.currentY += (targetY - p.currentY) * 0.1;
            p.mesh.position.y = p.currentY - 0.35;
            p.edge.position.y = p.currentY - 0.35;
          });

          nodeMeshes.forEach((n, idx) => {
            const isSelected = n.id === selectedRef.current;
            const targetY = tierYForKind(n.kind, st.exploded) + (isSelected ? 0.15 : 0);
            n.currentY += (targetY - n.currentY) * 0.1;
            n.group.position.set(n.baseX, n.currentY, n.baseZ);
            n.hitMesh.rotation.y = elapsed * (isSelected ? 1.15 : 0.42) + idx * 0.4;
            n.hitMesh.scale.setScalar(isSelected ? 1.24 : 1.0);
            n.ringMat.opacity = isSelected ? 0.94 : 0.45;
          });

          edgeLinks.forEach((edge) => {
            const pA = posLookup.get(edge.fromId);
            const pB = posLookup.get(edge.toId);
            if (!pA || !pB) return;

            const posAttr = edge.lineGeo.attributes.position as ThreeNS.BufferAttribute;
            posAttr.setXYZ(0, pA.x, pA.y, pA.z);
            posAttr.setXYZ(1, pB.x, pB.y, pB.z);
            posAttr.needsUpdate = true;

            const activeEdge =
              edge.fromId === selectedRef.current || edge.toId === selectedRef.current;
            edge.lineMat.opacity = activeEdge ? 0.92 : 0.36;

            const t = (elapsed * 0.48 + edge.offset) % 1;
            edge.pulse.position.lerpVectors(pA, pB, t);
            edge.pulse.scale.setScalar(activeEdge ? 1.35 : 0.85);
          });

          controls.update();
          renderer.render(scene, camera);
        };
        animate();

        cleanup = () => {
          cancelAnimationFrame(rafId);
          ro.disconnect();
          renderer.domElement.removeEventListener('click', handleClick);
          controls.dispose();
          edgeLinks.forEach((e) => {
            e.lineGeo.dispose();
            e.lineMat.dispose();
          });
          pulseGeo.dispose();
          pulseMat.dispose();
          texturesToDispose.forEach((tx) => tx.dispose());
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
              cleanup = null;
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
  }, [graph, theme, zoomResetSignal, resolvedQuality]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={`Interactive 3D exploded architecture viewer for ${graph.title}`}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
    />
  );
}
