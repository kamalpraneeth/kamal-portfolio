'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import { SpriteLabel3D } from './SpriteLabel3D';
import type { ArchitectureGraph } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';

function DataPulse({
  start,
  end,
  color,
  offset,
}: {
  start: readonly [number, number, number];
  end: readonly [number, number, number];
  color: string;
  offset: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = (state.clock.elapsedTime * 0.48 + offset) % 1;
    ref.current.position.set(
      start[0] + (end[0] - start[0]) * t,
      start[1] + (end[1] - start[1]) * t,
      start[2] + (end[2] - start[2]) * t
    );
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.065, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function ArchitectureGraphScene({
  graph,
  selectedNodeId,
  onSelectNode,
  theme,
}: {
  graph: ArchitectureGraph;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  theme: ThemeMode;
}) {
  const nodeMap = useMemo(() => {
    const m = new Map(graph.nodes.map((n) => [n.id, n]));
    return m;
  }, [graph.nodes]);

  const edgeColor = theme === 'dark' ? '#64748b' : '#475569';

  return (
    <group>
      {/* Spatial Edges + Data Pulses */}
      {graph.edges.map(([fromId, toId], idx) => {
        const from = nodeMap.get(fromId);
        const to = nodeMap.get(toId);
        if (!from || !to) return null;
        const highlighted = fromId === selectedNodeId || toId === selectedNodeId;
        const p1: [number, number, number] = [...from.pos3d];
        const p2: [number, number, number] = [...to.pos3d];
        return (
          <group key={`${fromId}-${toId}`}>
            <Line
              points={[p1, p2]}
              color={highlighted ? '#38bdf8' : edgeColor}
              lineWidth={highlighted ? 2.4 : 1.1}
              transparent
              opacity={highlighted ? 0.95 : 0.42}
            />
            <DataPulse start={p1} end={p2} color={highlighted ? '#38bdf8' : from.color} offset={idx * 0.19} />
          </group>
        );
      })}

      {/* 3D Component Nodes */}
      {graph.nodes.map((node) => {
        const isSelected = node.id === selectedNodeId;
        return (
          <group key={node.id} position={[...node.pos3d]}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(node.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default';
              }}
            >
              <boxGeometry args={isSelected ? [0.76, 0.56, 0.56] : [0.64, 0.46, 0.46]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isSelected ? 0.52 : 0.18}
                metalness={0.35}
                roughness={0.28}
              />
            </mesh>
            <SpriteLabel3D
              text={node.label}
              position={[0, -0.58, 0]}
              selected={isSelected}
              onClick={() => onSelectNode(node.id)}
            />
          </group>
        );
      })}
    </group>
  );
}

export default function ArchitectureScene3D({
  graph,
  selectedNodeId,
  onSelectNode,
  theme,
  active,
}: {
  graph: ArchitectureGraph;
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
  theme: ThemeMode;
  active: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.8, 8.8], fov: 44 }}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 8, 6]} intensity={1.2} />
      <pointLight position={[-5, -4, 4]} intensity={0.55} color="#38bdf8" />
      <ArchitectureGraphScene
        graph={graph}
        selectedNodeId={selectedNodeId}
        onSelectNode={onSelectNode}
        theme={theme}
      />
      <OrbitControls enablePan={false} enableZoom maxDistance={13} minDistance={4.8} />
    </Canvas>
  );
}
