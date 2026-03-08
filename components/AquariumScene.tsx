'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import TankFilter from './features/TankFilter';
import Orangefish from './features/Orangefish';
import Shipwreck from './features/Shipwreck';
import Bluefish from './features/Bluefish';
import Waterline from './features/Waterline';
import Pebbles from './features/Pebbles';
import Plant from './features/Plant';
import TankFrame from './TankFrame';

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1.2} castShadow />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#5DA9FF" />
      <pointLight position={[5, 3, 5]} intensity={0.4} color="#4CD3A1" />

      <TankFrame />

      {/* Waterline - top-center */}
      <Waterline />

      {/* TankFilter - top-left */}
      <TankFilter />

      {/* Bluefish - center */}
      <Bluefish />

      {/* Shipwreck - bottom-left */}
      <Shipwreck />

      {/* Orangefish - bottom-right */}
      <Orangefish />

      {/* Plant - bottom-right */}
      <Plant />

      {/* Pebbles - bottom-center */}
      <Pebbles />
    </>
  );
}

export default function AquariumScene() {
  return (
    <div className="w-full h-screen bg-[#0a1628]">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense
          fallback={
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="#3EC6B6" wireframe />
            </mesh>
          }
        >
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
