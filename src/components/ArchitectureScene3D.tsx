'use client';

import React, { useEffect, useRef } from 'react';
import type { ArchNodeKind, ArchitectureGraph } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';

function createLabelSpriteTexture(THREE: typeof import('three'), text: string, selected: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 76;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = selected ? '#060e1c' : 'rgba(8, 20, 38, 0.92)';
  ctx.strokeStyle = selected ? '#a7c7e7' : 'rgba(167, 199, 231, 0.28)';
  ctx.lineWidth = selected ? 3 : 2;

  const r = 14;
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

  ctx.fillStyle = selected ? '#ffffff' : '#e2e8f0';
  ctx.font = '600 25px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 22), canvas.width / 2, canvas.height / 2 + 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeNodeGeometry(THREE: typeof import('three'), kind: ArchNodeKind, selected: boolean) {
  const s = selected ? 1.22 : 1;
  switch (kind) {
    case 'database':
      return new THREE.CylinderGeometry(0.32 * s, 0.32 * s, 0.56 * s, 18);
    case 'ai':
      return new THREE.IcosahedronGeometry(0.38 * s, 1);
    case 'infra':
      return new THREE.CylinderGeometry(0.36 * s, 0.36 * s, 0.44 * s, 6);
    case 'service':
    default:
      return new THREE.OctahedronGeometry(0.38 * s, 0);
  }
}

export default function ArchitectureScene3D({
  graph,
  selectedNodeId,
  onSelectNode,
  theme,
  active,
  zoomResetSignal,
}: {
  graph: ArchitectureGraph;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  theme: ThemeMode;
  active: boolean;
  zoomResetSignal: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const selectedRef = useRef(selectedNodeId);
  const activeRef = useRef(active);
  const onSelectRef = useRef(onSelectNode);

  useEffect(() => {
    selectedRef.current = selectedNodeId;
  }, [selectedNodeId]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    onSelectRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let cleanup: (() => void) | null = null;

    Promise.all([
      import('three'),
      import('three/examples/jsm/controls/OrbitControls.js'),
    ]).then(([THREE, { OrbitControls }]) => {
      if (disposed || !containerRef.current) return;

      const width = container.clientWidth || 640;
      const height = container.clientHeight || 380;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 60);
      camera.position.set(0, 1.8, 8.8);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.minDistance = 4.6;
      controls.maxDistance = 13.2;

      const ambient = new THREE.AmbientLight(0xffffff, 0.9);
      const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
      dirLight.position.set(5, 8, 6);
      const pt = new THREE.PointLight(0xa7c7e7, 1.35, 24);
      pt.position.set(-5, -3, 4);
      scene.add(ambient, dirLight, pt);

      const disposables: Array<{ dispose: () => void }> = [];
      const nodeMeshes: Array<{ id: string; mesh: InstanceType<typeof THREE.Mesh>; labelMat: InstanceType<typeof THREE.SpriteMaterial>; baseColor: string }> = [];
      const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));

      const packets: Array<{
        start: InstanceType<typeof THREE.Vector3>;
        end: InstanceType<typeof THREE.Vector3>;
        mesh: InstanceType<typeof THREE.Mesh>;
        offset: number;
      }> = [];

      const packetGeo = new THREE.SphereGeometry(0.068, 10, 10);
      disposables.push(packetGeo);

      graph.edges.forEach(([fromId, toId], idx) => {
        const from = nodeMap.get(fromId);
        const to = nodeMap.get(toId);
        if (!from || !to) return;

        const p1 = new THREE.Vector3(...from.pos3d);
        const p2 = new THREE.Vector3(...to.pos3d);
        const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        const lineMat = new THREE.LineBasicMaterial({
          color: theme === 'dark' ? 0x64748b : 0x475569,
          transparent: true,
          opacity: 0.55,
        });
        scene.add(new THREE.Line(lineGeo, lineMat));
        disposables.push(lineGeo, lineMat);

        const packetMat = new THREE.MeshBasicMaterial({ color: from.color });
        const packetMesh = new THREE.Mesh(packetGeo, packetMat);
        scene.add(packetMesh);
        disposables.push(packetMat);
        packets.push({ start: p1, end: p2, mesh: packetMesh, offset: idx * 0.21 });
      });

      graph.nodes.forEach((node) => {
        const isSel = node.id === selectedRef.current;
        const geo = makeNodeGeometry(THREE, node.kind, isSel);
        const mat = new THREE.MeshStandardMaterial({
          color: node.color,
          emissive: node.color,
          emissiveIntensity: isSel ? 0.58 : 0.18,
          metalness: 0.45,
          roughness: 0.25,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(...node.pos3d);
        mesh.userData = { nodeId: node.id };
        scene.add(mesh);
        disposables.push(geo, mat);

        const tex = createLabelSpriteTexture(THREE, node.label, isSel);
        const spMat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
        const sprite = new THREE.Sprite(spMat);
        sprite.position.set(node.pos3d[0], node.pos3d[1] - 0.62, node.pos3d[2]);
        sprite.scale.set(2.1, 0.44, 1);
        scene.add(sprite);
        if (tex) disposables.push(tex);
        disposables.push(spMat);

        nodeMeshes.push({ id: node.id, mesh, labelMat: spMat, baseColor: node.color });
      });

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      const onPointerDown = (e: PointerEvent) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodeMeshes.map((n) => n.mesh), false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData?.nodeId as string | undefined;
          if (hitId) onSelectRef.current(hitId);
        }
      };

      const onResize = () => {
        if (!containerRef.current) return;
        const w = containerRef.current.clientWidth || 640;
        const h = containerRef.current.clientHeight || 380;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      renderer.domElement.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('resize', onResize, { passive: true });

      const clock = new THREE.Clock();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!activeRef.current || document.hidden) return;
        const t = clock.getElapsedTime();

        nodeMeshes.forEach((n) => {
          const isSel = n.id === selectedRef.current;
          const m = n.mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>;
          m.emissiveIntensity = isSel ? 0.6 : 0.16;
          n.mesh.scale.setScalar(isSel ? 1.2 : 1.0);
          n.mesh.rotation.y += 0.008;
        });

        packets.forEach(({ start, end, mesh, offset }) => {
          const p = (t * 0.42 + offset) % 1;
          mesh.position.lerpVectors(start, end, p);
        });

        controls.update();
        renderer.render(scene, camera);
      };

      animate();

      cleanup = () => {
        cancelAnimationFrame(rafId);
        renderer.domElement.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('resize', onResize);
        controls.dispose();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [graph, theme, zoomResetSignal]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label={`Interactive 3D topology of ${graph.title}`}
    />
  );
}
