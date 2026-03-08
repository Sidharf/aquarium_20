'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const [dragging, setDragging] = useState(false);
  const swingRef = useRef(0);
  const velocityRef = useRef(0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (dragging) return;

    velocityRef.current *= 0.95;
    swingRef.current += velocityRef.current * delta;
    swingRef.current *= 0.98;
    groupRef.current.rotation.z = swingRef.current;
  });

  const handlePointerDown = () => setDragging(true);
  const handlePointerUp = () => {
    setDragging(false);
    velocityRef.current = -swingRef.current * 3;
  };

  return (
    <group
      ref={groupRef}
      position={[2.5, -1.8, 0.5]}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Stem */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 1, 8]} />
        <meshStandardMaterial color="#2d5a27" roughness={0.8} metalness={0} />
      </mesh>
      {/* Leaves */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          position={[
            Math.sin(i * 1.2) * 0.3,
            0.3 + i * 0.2,
            Math.cos(i * 1.2) * 0.3,
          ]}
          rotation={[0, 0, Math.sin(i) * 0.3]}
          castShadow
        >
          <sphereGeometry args={[0.15, 8, 8]} />
          <meshStandardMaterial
            color="#228B22"
            roughness={0.6}
            metalness={0}
          />
        </mesh>
      ))}
    </group>
  );
}
