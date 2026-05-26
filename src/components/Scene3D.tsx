'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

function AbstractShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock, pointer }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    // Rotate slowly
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.y = t * 0.15;
    
    // Subtle reaction to mouse movement
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, pointer.x * 2, 0.05);
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, pointer.y * 2, 0.05);
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[2, 20]} />
        <MeshDistortMaterial
          color="#111827"
          emissive="#3B82F6"
          emissiveIntensity={0.2}
          roughness={0.2}
          metalness={0.8}
          distort={0.4}
          speed={2}
          wireframe={false}
        />
      </mesh>
      {/* Wireframe overlay for the futuristic chip/abstract look */}
      <mesh scale={1.52}>
        <icosahedronGeometry args={[2, 8]} />
        <MeshDistortMaterial
          color="#8B5CF6"
          roughness={0.1}
          metalness={0.8}
          distort={0.3}
          speed={2.5}
          wireframe={true}
          transparent
          opacity={0.15}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#3B82F6" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#8B5CF6" />
      <spotLight position={[0, 10, 0]} intensity={1.5} penumbra={1} color="#ffffff" />
      
      {/* Floating particles/stars in background */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <AbstractShape />
    </>
  );
}

export default function Scene3D() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: 'transparent'
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

