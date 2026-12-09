'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { CORE_DOMAINS } from './StaticEngineeringCore';
import type { ThemeMode } from './ThemeProvider';

const VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.3);
    float pulse = 0.5 + 0.5 * sin(uTime * 1.4);
    vec3 col = mix(uPrimary, uSecondary, 0.35 + 0.35 * pulse);
    float alpha = clamp(0.28 + fresnel * 0.72, 0.2, 0.96);
    gl_FragColor = vec4(col * (0.65 + fresnel * 0.9), alpha);
  }
`;

function IntelligenceSculpture({
  activeIndex,
  onSelect,
  theme,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  theme: ThemeMode;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  const activeColor = CORE_DOMAINS[activeIndex]?.color ?? '#38bdf8';

  const shaderUniforms = useMemo(
    () => ({
      uPrimary: { value: new THREE.Color(theme === 'dark' ? '#38bdf8' : '#0284c7') },
      uSecondary: { value: new THREE.Color(theme === 'dark' ? '#818cf8' : '#4f46e5') },
      uTime: { value: 0 },
    }),
    [theme]
  );

  const nodePositions = useMemo(() => {
    const r = 1.9;
    return CORE_DOMAINS.map((domain, idx) => {
      const phi = (idx / CORE_DOMAINS.length) * Math.PI * 2;
      const elevation = Math.sin(idx * 1.9) * 0.65;
      return {
        domain,
        idx,
        position: [
          Math.cos(phi) * r,
          elevation,
          Math.sin(phi) * r,
        ] as [number, number, number],
      };
    });
  }, []);

  useFrame((state, delta) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (rootRef.current) {
      const targetRotY = state.pointer.x * 0.45 + state.clock.elapsedTime * 0.14;
      const targetRotX = -state.pointer.y * 0.25;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, Math.min(1, delta * 3));
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, Math.min(1, delta * 3));
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.16;
    if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.12;
  });

  const wireColor = theme === 'dark' ? '#94a3b8' : '#475569';
  const origin: [number, number, number] = [0, 0, 0];

  return (
    <group ref={rootRef}>
      {/* Central GLSL Fresnel Core */}
      <mesh>
        <icosahedronGeometry args={[0.78, 2]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          transparent
          uniforms={shaderUniforms}
        />
      </mesh>

      {/* Geometric Outer Geodesic Wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshBasicMaterial color={activeColor} wireframe transparent opacity={0.42} />
      </mesh>

      {/* Precision Gimbal Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[1.62, 0.014, 16, 84]} />
        <meshBasicMaterial color={wireColor} transparent opacity={0.34} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.3, 0.2]}>
        <torusGeometry args={[2.02, 0.012, 16, 96]} />
        <meshBasicMaterial color={activeColor} transparent opacity={0.28} />
      </mesh>

      {/* Domain Nodes & Neural Filaments */}
      {nodePositions.map(({ domain, idx, position }) => {
        const isSelected = idx === activeIndex;
        return (
          <group key={domain.id}>
            <Line
              points={[origin, position]}
              color={isSelected ? domain.color : wireColor}
              lineWidth={isSelected ? 2 : 0.85}
              transparent
              opacity={isSelected ? 0.92 : 0.28}
            />
            <mesh
              position={position}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(idx);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'default';
              }}
            >
              <sphereGeometry args={[isSelected ? 0.19 : 0.13, 24, 24]} />
              <meshStandardMaterial
                color={domain.color}
                emissive={domain.color}
                emissiveIntensity={isSelected ? 0.7 : 0.22}
                roughness={0.28}
                metalness={0.45}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function EngineeringCore3D({
  activeIndex,
  onSelect,
  theme,
  active,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  theme: ThemeMode;
  active: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.25, 4.9], fov: 42 }}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={theme === 'dark' ? 0.65 : 0.85} />
      <directionalLight position={[4, 5, 6]} intensity={1.15} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={0.6} color="#38bdf8" />
      <IntelligenceSculpture activeIndex={activeIndex} onSelect={onSelect} theme={theme} />
    </Canvas>
  );
}
