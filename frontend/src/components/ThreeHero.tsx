'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';
import { Suspense } from 'react';

function Orb() {
  return (
    <Float speed={2} rotationIntensity={2} floatIntensity={3}>
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#1451ff" metalness={0.5} roughness={0.2} />
      </mesh>
    </Float>
  );
}

export default function ThreeHero() {
  return (
    <div className="h-[320px] w-full rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }} shadows>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 3, 2]} intensity={2} />
        <Suspense fallback={null}>
          <Environment preset="night" />
          <Orb />
          <OrbitControls enablePan={false} minDistance={2.5} maxDistance={5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
