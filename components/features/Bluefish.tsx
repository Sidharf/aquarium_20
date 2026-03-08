'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Bluefish() {
  const groupRef = useRef<THREE.Group>(null);
  const [clicked, setClicked] = useState(false);
  const clickTimerRef = useRef(0);
  const targetRef = useRef(new THREE.Vector3(0, 0, 0));
  const posRef = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    if (clicked) {
      clickTimerRef.current += delta;
      groupRef.current.scale.setScalar(1 + Math.sin(clickTimerRef.current * 20) * 0.05);
      if (clickTimerRef.current > 3) {
        setClicked(false);
      }
    } else {
      targetRef.current.x += (Math.random() - 0.5) * 0.01;
      targetRef.current.y += (Math.random() - 0.5) * 0.01;
      targetRef.current.z += (Math.random() - 0.5) * 0.01;
      targetRef.current.clamp(
        new THREE.Vector3(-2, -1.5, -1),
        new THREE.Vector3(2, 1.5, 1)
      );
      posRef.current.lerp(targetRef.current, delta);
      groupRef.current.position.copy(posRef.current);
      groupRef.current.lookAt(
        posRef.current.x + 0.1,
        posRef.current.y,
        posRef.current.z
      );
    }
  });

  const handleClick = () => {
    setClicked(true);
    clickTimerRef.current = 0;
  };

  return (
    <group
      ref={groupRef}
      onClick={handleClick}
      onPointerOver={(e) => (e.stopPropagation(), (document.body.style.cursor = 'pointer'))}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      <mesh castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial
          color="#1a237e"
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>
      {/* Eyes - widen when clicked */}
      <mesh
        position={[0.08, 0.05, 0.18]}
        scale={clicked ? [1.5, 1.5, 1] : [1, 1, 1]}
      >
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" />
      </mesh>
      <mesh
        position={[0.08, 0.05, 0.18]}
        scale={[0.5, 0.5, 0.5]}
      >
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      {/* Yellow fins */}
      <mesh position={[0, 0.15, 0]} rotation={[0.5, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 0.02, 0.1]} />
        <meshStandardMaterial color="#FFD54F" roughness={0.6} />
      </mesh>
      {/* Yellow tail */}
      <mesh position={[-0.25, 0, 0]} castShadow>
        <coneGeometry args={[0.1, 0.25, 8]} />
        <meshStandardMaterial color="#FFD54F" roughness={0.6} />
      </mesh>
    </group>
  );
}
