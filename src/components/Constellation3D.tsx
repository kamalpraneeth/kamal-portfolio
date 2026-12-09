'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import { SpriteLabel3D } from './SpriteLabel3D';
import { EXPERTISE_CATEGORIES } from '@/data/portfolio';
import type { ThemeMode } from './ThemeProvider';

function ConstellationScene({
  selectedId,
  onSelect,
  theme,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  theme: ThemeMode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const hubs = useMemo(() => {
    return EXPERTISE_CATEGORIES.map((cat, idx) => {
      const theta = (idx / EXPERTISE_CATEGORIES.length) * Math.PI * 2;
      const y = (idx % 2 === 0 ? 1 : -1) * 0.72 + Math.cos(idx * 1.4) * 0.28;
      const r = 2.45;
      return {
        cat,
        pos: [Math.cos(theta) * r, y, Math.sin(theta) * r] as [number, number, number],
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  const linkColor = theme === 'dark' ? '#64748b' : '#475569';

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[0.38, 24, 24]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.45} metalness={0.5} roughness={0.2} />
      </mesh>

      {hubs.map(({ cat, pos }, idx) => {
        const nextPos = hubs[(idx + 1) % hubs.length].pos;
        const selected = cat.id === selectedId;
        return (
          <group key={cat.id}>
            <Line
              points={[[0, 0, 0], pos]}
              color={selected ? cat.color : linkColor}
              lineWidth={selected ? 2.2 : 0.9}
              transparent
              opacity={selected ? 0.95 : 0.35}
            />
            <Line
              points={[pos, nextPos]}
              color={linkColor}
              lineWidth={0.75}
              transparent
              opacity={0.22}
            />
            <group position={pos}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(cat.id);
                }}
              >
                <icosahedronGeometry args={[selected ? 0.34 : 0.24, 1]} />
                <meshStandardMaterial
                  color={cat.color}
                  emissive={cat.color}
                  emissiveIntensity={selected ? 0.7 : 0.25}
                  roughness={0.25}
                  metalness={0.45}
                />
              </mesh>
              <SpriteLabel3D
                text={cat.shortTitle}
                position={[0, -0.48, 0]}
                selected={selected}
                onClick={() => onSelect(cat.id)}
              />
            </group>
          </group>
        );
      })}
    </group>
  );
}

export default function Constellation3D({
  selectedId,
  onSelect,
  theme,
  active,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  theme: ThemeMode;
  active: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.5, 6.2], fov: 44 }}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault());
      }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.15} />
      <ConstellationScene selectedId={selectedId} onSelect={onSelect} theme={theme} />
      <OrbitControls enablePan={false} enableZoom={false} />
    </Canvas>
  );
}
