'use client';

import React, { useEffect, useRef } from 'react';
import type * as ThreeNS from 'three';
import type { ArchNodeKind, ArchitectureGraph } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';
import { createHoloGlassShaderMaterial, createHoloStudioEnv } from '@/lib/hologramMaterials';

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
  const spread = exploded ? 1.55 : 0.42;
  switch (kind) {
    case 'service':
      return spread;
    case 'ai':
      return 0.05;
    case 'database':
    case 'infra':
    default:
      return -spread;
  }
}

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
    let cleanup: (() => void) | null = null;

    const bootWebGL = () => {
      if (booted || disposed) return;
      booted = true;
      Promise.all([
        import('three'),
        import('three/examples/jsm/controls/OrbitControls.js'),
      ]).then(([THREE, { OrbitControls }]) => {
      if (disposed || !containerRef.current) return;

      const width = container.clientWidth || 640;
      const height = container.clientHeight || 420;
      const isDark = theme === 'dark';

      let renderer: ThreeNS.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const envTex = createHoloStudioEnv(THREE, isDark);
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(44, width / Math.max(1, height), 0.1, 70);
      camera.position.set(0.6, 2.8, 9.6);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = 5.4;
      controls.maxDistance = 14.5;

      scene.add(new THREE.DirectionalLight(0xffffff, 1.9).translateX(4).translateY(6).translateZ(5));
      scene.add(new THREE.PointLight(0x00e5ff, 3.6, 18).translateY(3));

      // Three Stacked Holographic Translucent Platforms (Reference Image 3 Bottom)
      const tierSpecs = [
        { yKind: 'service' as ArchNodeKind, color: 0x00e5ff },
        { yKind: 'ai' as ArchNodeKind, color: 0x8b5cf6 },
        { yKind: 'infra' as ArchNodeKind, color: 0x4169e1 },
      ];
      const glassPlatforms: Array<{
        mesh: ThreeNS.Mesh;
        edge: ThreeNS.LineSegments;
        mat: ReturnType<typeof createHoloGlassShaderMaterial>;
        kind: ArchNodeKind;
        currentY: number;
      }> = [];

      tierSpecs.forEach((tier) => {
        const mat = createHoloGlassShaderMaterial(THREE, {
          primaryColor: isDark ? 0x071526 : 0xdbeafe,
          edgeColor: tier.color,
          opacity: isDark ? 0.2 : 0.16,
          scanIntensity: 0.12,
        });
        const slab = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.06, 4.4), mat);
        const edge = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(9.6, 0.06, 4.4)),
          new THREE.LineBasicMaterial({ color: tier.color, transparent: true, opacity: 0.72 })
        );
        const y0 = tierYForKind(tier.yKind, true);
        slab.position.y = y0 - 0.34;
        edge.position.y = y0 - 0.34;
        scene.add(slab);
        scene.add(edge);
        glassPlatforms.push({ mesh: slab, edge, mat, kind: tier.yKind, currentY: y0 });
      });

      const nodeMeshes: Array<{
        id: string;
        kind: ArchNodeKind;
        baseX: number;
        baseZ: number;
        currentY: number;
        group: ThreeNS.Group;
        hitMesh: ThreeNS.Mesh;
        ring: ThreeNS.Mesh;
        ringMat: ThreeNS.MeshBasicMaterial;
      }> = [];
      const texturesToDispose: ThreeNS.CanvasTexture[] = [];

      const posLookup = new Map<string, ThreeNS.Vector3>();

      graph.nodes.forEach((node) => {
        const group = new THREE.Group();
        const y0 = tierYForKind(node.kind, true);
        const [bx, , bz] = node.pos3d;
        group.position.set(bx, y0, bz * 1.15);
        posLookup.set(node.id, group.position);

        const colHex = new THREE.Color(node.color).getHex();
        let primaryGeo: ThreeNS.BufferGeometry;
        switch (node.kind) {
          case 'database':
            // Illuminated Cylinder structure for databases
            primaryGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.56, 20);
            break;
          case 'ai':
            // Layered AI processor stack geometry
            primaryGeo = new THREE.BoxGeometry(0.58, 0.34, 0.58);
            break;
          case 'infra':
            // Hexagonal Cloud platform pod
            primaryGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.28, 6);
            break;
          case 'service':
          default:
            // Transparent bevel API / UI display prism
            primaryGeo = new THREE.OctahedronGeometry(0.38, 0);
            break;
        }

        const coreMat = new THREE.MeshStandardMaterial({
          color: colHex,
          emissive: colHex,
          emissiveIntensity: 0.42,
          roughness: 0.2,
          metalness: 0.85,
          transparent: true,
          opacity: 0.86,
        });
        const core = new THREE.Mesh(primaryGeo, coreMat);
        group.add(core);

        const wire = new THREE.LineSegments(
          new THREE.EdgesGeometry(primaryGeo),
          new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })
        );
        group.add(wire);

        const ringMat = new THREE.MeshBasicMaterial({
          color: colHex,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        });
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.56, 32), ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = -0.26;
        group.add(ring);

        const tex = createLabelSpriteTexture(
          THREE,
          node.label,
          node.id === selectedRef.current,
          isDark
        );
        if (tex) {
          texturesToDispose.push(tex);
          const spMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
          const sprite = new THREE.Sprite(spMat);
          sprite.scale.set(2.05, 0.46, 1);
          sprite.position.set(0, 0.68, 0);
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
          ring,
          ringMat,
        });
      });

      // Dynamic Dynamic Tube Connectors + Flowing Data Pulses updated alongside exploded platform tiers
      const edgeLinks: Array<{
        fromId: string;
        toId: string;
        line: ThreeNS.Line;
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
        const line = new THREE.Line(lineGeo, lineMat);
        scene.add(line);

        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        scene.add(pulse);

        edgeLinks.push({
          fromId,
          toId,
          line,
          lineGeo,
          lineMat,
          pulse,
          offset: (idx * 0.21) % 1,
        });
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
          const hitObj = hits[0].object;
          const found = nodeMeshes.find((n) => n.hitMesh === hitObj);
          if (found) {
            onSelectRef.current(found.id);
          }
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

      const animate = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastMs) * 0.001);
        lastMs = now;
        if (!inView && !stateRef.current.active) return;

        const st = stateRef.current;
        if (st.active && !st.paused) {
          elapsed += dt;
        }

        // Smoothly animate Exploded vs Reassembled holographic platforms
        glassPlatforms.forEach((p) => {
          const targetY = tierYForKind(p.kind, st.exploded);
          p.currentY += (targetY - p.currentY) * 0.1;
          p.mesh.position.y = p.currentY - 0.34;
          p.edge.position.y = p.currentY - 0.34;
          p.mat.uniforms.uTime.value = elapsed;
        });

        nodeMeshes.forEach((n, idx) => {
          const isSelected = n.id === selectedRef.current;
          const targetY = tierYForKind(n.kind, st.exploded) + (isSelected ? 0.14 : 0);
          n.currentY += (targetY - n.currentY) * 0.1;
          n.group.position.set(n.baseX, n.currentY, n.baseZ);
          n.hitMesh.rotation.y = elapsed * (isSelected ? 1.15 : 0.42) + idx * 0.4;
          const s = isSelected ? 1.24 : 1.0;
          n.hitMesh.scale.set(s, s, s);
          n.ringMat.opacity = isSelected ? 0.92 : 0.42;
        });

        // Update connecting lines & flowing data particles dynamically between moving tiers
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
          edge.lineMat.opacity = activeEdge ? 0.9 : 0.36;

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
        io.disconnect();
        ro.disconnect();
        renderer.domElement.removeEventListener('click', handleClick);
        controls.dispose();
        glassPlatforms.forEach((p) => p.mat.dispose());
        edgeLinks.forEach((e) => {
          e.lineGeo.dispose();
          e.lineMat.dispose();
        });
        pulseGeo.dispose();
        pulseMat.dispose();
        texturesToDispose.forEach((tx) => tx.dispose());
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
  }, [graph, theme, zoomResetSignal]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={`Interactive 3D exploded architecture viewer for ${graph.title}`}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[440px]"
    />
  );
}
