'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

export default function TankFrame() {
  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#87ceeb',
        transparent: true,
        opacity: 0.15,
        roughness: 0.05,
        metalness: 0,
        transmission: 0.9,
        thickness: 0.5,
        ior: 1.33,
      }),
    []
  );

  return (
    <group>
      {/* Back wall */}
      <mesh position={[0, 0, -2]} material={glassMaterial}>
        <planeGeometry args={[6, 4]} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-3, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={glassMaterial}>
        <planeGeometry args={[4, 4]} />
      </mesh>
      {/* Right wall */}
      <mesh position={[3, 0, 0]} rotation={[0, -Math.PI / 2, 0]} material={glassMaterial}>
        <planeGeometry args={[4, 4]} />
      </mesh>
      {/* Floor - darker */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 4]} />
        <meshStandardMaterial color="#2d5a4a" roughness={0.9} metalness={0} />
      </mesh>
    </group>
  );
}
