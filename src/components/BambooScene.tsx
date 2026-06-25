"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

useGLTF.preload("/model-v1.glb");
useGLTF.preload("/model-v2.glb");

function Model({ version }: { version: 1 | 2 }) {
  const src = version === 1 ? "/model-v1.glb" : "/model-v2.glb";
  const { scene } = useGLTF(src);
  return <primitive object={scene} scale={3} position={[0, -2, 0]} />;
}

export default function BambooScene({ version }: { version: 1 | 2 }) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [3, 3, 5], fov: 48 }}
        shadows
        gl={{ antialias: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[6, 9, 6]} intensity={1.4} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[0, 6, 3]} intensity={0.6} color="#22d3ee" />
        <pointLight position={[-3, 3, -1]} intensity={0.3} color="#a78bfa" />
        <Suspense fallback={null}>
          <Model version={version} />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={16}
          makeDefault
        />
      </Canvas>

      <div className="absolute top-4 right-4 pointer-events-none text-xs text-slate-700 font-mono">
        Drag to orbit · Scroll to zoom
      </div>
    </div>
  );
}
