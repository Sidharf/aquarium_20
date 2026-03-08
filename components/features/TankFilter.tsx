'use client';

import { useRef, useState } from 'react';
import * as THREE from 'three';

export default function TankFilter() {
  const [on, setOn] = useState(true);
  const groupRef = useRef<THREE.Group>(null);

  const handleSwitchClick = (e: THREE.Event) => {
    e.stopPropagation();
    setOn((v) => !v);
  };

  return (
    <group ref={groupRef} position={[-2.5, 1.5, 0]}>
      {/* Filter body - metal cylinder */}
      <mesh position={[0, -0.5, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.25, 1.2, 16]} />
        <meshStandardMaterial
          color="#9e9e9e"
          roughness={0.3}
          metalness={0.9}
        />
      </mesh>
      {/* Top switch - clickable */}
      <mesh
        position={[0, 0.6, 0]}
        onClick={handleSwitchClick}
        onPointerOver={(e) => (e.stopPropagation(), (document.body.style.cursor = 'pointer'))}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <cylinderGeometry args={[0.12, 0.12, 0.15, 16]} />
        <meshStandardMaterial
          color={on ? '#4CD3A1' : '#757575'}
          roughness={0.4}
          metalness={0.5}
        />
      </mesh>
      {/* Intake tube */}
      <mesh position={[0, -1.2, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 0.4, 12]} />
        <meshStandardMaterial
          color="#757575"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}
