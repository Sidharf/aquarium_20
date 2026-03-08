'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Orangefish() {
  const groupRef = useRef<THREE.Group>(null);
  const targetRef = useRef(new THREE.Vector3(2, -1.5, 0.5));
  const posRef = useRef(new THREE.Vector3(2, -1.5, 0.5));

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    targetRef.current.x += (Math.random() - 0.5) * 0.02;
    targetRef.current.y = -1.5 + (Math.random() - 0.5) * 0.3;
    targetRef.current.z = 0.5 + (Math.random() - 0.5) * 0.2;
    targetRef.current.clamp(
      new THREE.Vector3(1, -2, 0),
      new THREE.Vector3(3.5, -1, 1)
    );
    posRef.current.lerp(targetRef.current, delta * 2);
    groupRef.current.position.copy(posRef.current);
    groupRef.current.lookAt(
      posRef.current.x + 0.1,
      posRef.current.y,
      posRef.current.z
    );
  });

  return (
    <group ref={groupRef}>
      <mesh castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color="#FF8A65"
          roughness={0.6}
          metalness={0}
        />
      </mesh>
      {/* Stripes */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0, 0.12 + i * 0.08]} castShadow>
          <boxGeometry args={[0.25, 0.02, 0.02]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
        </mesh>
      ))}
      {/* Tail */}
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color="#FF8A65" roughness={0.6} />
      </mesh>
    </group>
  );
}
