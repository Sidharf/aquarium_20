'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta;
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(timeRef.current * 0.5) * 0.02;
    }
  });

  return (
    <group position={[0, 2.2, 0]}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <planeGeometry args={[8, 0.3]} />
        <meshStandardMaterial
          color="#4CD3A1"
          transparent
          opacity={0.6}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>
      {/* Bubbles */}
      {[...Array(12)].map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 6,
            Math.sin(timeRef.current + i) * 0.1,
            (Math.random() - 0.5) * 0.2,
          ]}
        >
          <sphereGeometry args={[0.03 + Math.random() * 0.02, 8, 8]} />
          <meshStandardMaterial
            color="#FFFFFF"
            transparent
            opacity={0.8}
            roughness={0}
            metalness={0}
          />
        </mesh>
      ))}
    </group>
  );
}
