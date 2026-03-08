'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TankGlassProps {
  scumLevel: number; // 0 = clear, 1 = fully covered
}

export function TankGlass({ scumLevel }: TankGlassProps) {
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.color.lerp(
        new THREE.Color().setRGB(0.2 + scumLevel * 0.4, 0.6 + scumLevel * 0.3, 0.3),
        0.02
      );
      materialRef.current.transmission = Math.max(0.3, 1 - scumLevel * 0.7);
    }
  });

  return (
    <mesh receiveShadow>
      <boxGeometry args={[10, 6, 5]} />
      <meshPhysicalMaterial
        ref={materialRef}
        color="#88ccff"
        transmission={0.95}
        thickness={0.1}
        roughness={0.05}
        metalness={0}
        ior={1.33}
        transparent
      />
    </mesh>
  );
}
