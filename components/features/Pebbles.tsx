'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

const TAN_COLOR = '#D4A574';
const TAN_DARK = '#B8956A';

export default function Pebbles() {
  const pebbles = useMemo(() => {
    const arr: { pos: [number, number, number]; scale: number; rot: number }[] = [];
    for (let i = 0; i < 25; i++) {
      arr.push({
        pos: [
          (Math.random() - 0.5) * 6,
          -2.3,
          (Math.random() - 0.5) * 4,
        ],
        scale: 0.1 + Math.random() * 0.15,
        rot: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  return (
    <group>
      {pebbles.map((p, i) => (
        <mesh key={i} position={p.pos} rotation={[0, p.rot, 0]} castShadow>
          <sphereGeometry args={[p.scale, 8, 8]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? TAN_DARK : TAN_COLOR}
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}
