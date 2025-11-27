"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

function Model(props: any) {
  const gltf = useGLTF("/3d/base_basic_pbr.glb");
  return <primitive {...props} object={gltf.scene} />;
}

export default function App() {
  return (
    <Canvas camera={{ position: [5, 0, 5], fov: 25 }} style={{height:'100vh'}} className="bg-amber-500">
      <ambientLight intensity={Math.PI / 2} />
      <directionalLight color="red" position={[5, 5, 5]} intensity={1} />
      <Suspense fallback={null}>
        <Model />
      </Suspense>
      <OrbitControls autoRotate={true} />
    </Canvas>
  );
}