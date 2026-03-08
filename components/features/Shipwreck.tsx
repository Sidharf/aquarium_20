'use client';

import { useRef } from 'react';
import * as THREE from 'three';

export default function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[-2.2, -1.5, -0.5]} rotation={[0, 0, 0.1]}>
      {/* Hull - broken ship body */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.8, 0.4, 0.5]} />
        <meshStandardMaterial
          color="#8B4513"
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>
      {/* Broken mast */}
      <mesh position={[0.2, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.04, 0.6, 8]} />
        <meshStandardMaterial
          color="#5D4037"
          roughness={0.7}
          metalness={0}
        />
      </mesh>
      {/* Deck with "seabench" text area - simplified as dark panel */}
      <mesh position={[0, 0.5, 0.15]} castShadow>
        <boxGeometry args={[0.6, 0.08, 0.3]} />
        <meshStandardMaterial
          color="#1F2933"
          roughness={0.6}
          metalness={0}
        />
      </mesh>
      {/* Stern */}
      <mesh position={[-0.35, 0.35, 0]} rotation={[0, 0, 0.2]} castShadow>
        <boxGeometry args={[0.2, 0.3, 0.4]} />
        <meshStandardMaterial
          color="#6D4C41"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
