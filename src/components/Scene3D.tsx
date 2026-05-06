'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { MotionValue, useScroll } from 'framer-motion';

/* ────────────────────────────────────────────────────────────
   Props type
──────────────────────────────────────────────────────────── */
interface PlanetProps {
  position: [number, number, number];
  color: string;
  size: number;
  speed: number;
  scrollY: MotionValue<number>;
  parallaxFactor: number;
  hasRing?: boolean;
  hasMoon?: boolean;
}

/* ── Atmosphere Shader ─────────────────────────────────────── */
const atmosphereVertexShader = `
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const atmosphereFragmentShader = `
uniform vec3 glowColor;
varying vec3 vNormal;
void main() {
  // Calculate a Fresnel-like effect
  float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 3.0);
  gl_FragColor = vec4(glowColor, intensity * 1.2);
}
`;

/* ── Planet Component ──────────────────────────────────────── */
function Planet({ position, color, size, speed, scrollY, parallaxFactor, hasRing, hasMoon }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const baseY = position[1];
  
  // Memoize uniforms so they aren't recreated every render
  const uniforms = useMemo(() => ({
    glowColor: { value: new THREE.Color(color) }
  }), [color]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    // Rotate the whole planetary system majestically
    groupRef.current.rotation.y = t * speed * 0.15;
    groupRef.current.rotation.x = t * speed * 0.05; 
    
    // Parallax effect on scroll
    groupRef.current.position.y = baseY - scrollY.get() * parallaxFactor * 0.003;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Main Planet */}
      <mesh>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.8} 
          metalness={0.1} 
        />
      </mesh>

      {/* Atmosphere Glow */}
      <mesh scale={1.15}>
        <sphereGeometry args={[size, 32, 32]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={uniforms}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
        />
      </mesh>
      
      <mesh scale={1.15}>
        <sphereGeometry args={[size, 32, 32]} />
        <shaderMaterial
          vertexShader={atmosphereVertexShader}
          fragmentShader={atmosphereFragmentShader}
          uniforms={uniforms}
          blending={THREE.AdditiveBlending}
          side={THREE.FrontSide}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Realistic Flat Ring */}
      {hasRing && (
        <mesh rotation-x={Math.PI / 2.2} rotation-y={Math.PI / 8}>
          <ringGeometry args={[size * 1.4, size * 2.2, 64]} />
          <meshStandardMaterial 
            color={color} 
            side={THREE.DoubleSide}
            roughness={0.6} 
            metalness={0.2} 
            transparent 
            opacity={0.65} 
          />
        </mesh>
      )}

      {/* Orbiting Moon */}
      {hasMoon && (
        <group rotation-y={Math.PI / 4}>
          <mesh position={[size * 2.8, 0, 0]}>
            <sphereGeometry args={[size * 0.2, 32, 32]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.9} metalness={0.0} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/* ── Shape catalogue ────────────────────────────────────────── */
const CYAN   = '#00f5ff';
const PURPLE = '#8b5cf6';
const GREEN  = '#10b981';
const PINK   = '#f472b6';
const ORANGE = '#fb923c';
const BLUE   = '#3b82f6';

type ShapeDef = {
  pos: [number, number, number];
  color: string;
  size: number;
  speed: number;
  pf: number;
  hasRing?: boolean;
  hasMoon?: boolean;
};

const PLANETS: ShapeDef[] = [
  // Large — close
  { pos: [-5.5,  2.0, -3], color: CYAN,   size: 1.2,  speed: 0.5, pf: 1.8, hasRing: true },
  { pos: [ 5.0,  0.5, -4], color: PURPLE, size: 1.0,  speed: 0.4, pf: 2.2, hasMoon: true },
  { pos: [-4.0, -2.5, -2], color: GREEN,  size: 0.8,  speed: 0.6, pf: 1.5 },
  { pos: [ 4.5,  2.8, -3], color: ORANGE, size: 0.75, speed: 0.7, pf: 2.5, hasRing: true },
  // Medium — mid-depth
  { pos: [ 2.5, -3.5, -5], color: BLUE,   size: 0.65, speed: 0.8, pf: 3.0, hasMoon: true },
  { pos: [-3.0,  4.0, -6], color: PINK,   size: 0.6,  speed: 0.5, pf: 2.8 },
  { pos: [ 6.0, -1.5, -5], color: CYAN,   size: 0.55, speed: 0.9, pf: 3.5, hasRing: true },
  { pos: [-6.5,  0.0, -4], color: PURPLE, size: 0.65, speed: 0.6, pf: 2.0 },
  // Small — far back
  { pos: [ 1.0,  4.5, -7], color: GREEN,  size: 0.4,  speed: 1.1, pf: 4.0, hasMoon: true },
  { pos: [-1.5, -4.0, -6], color: ORANGE, size: 0.45, speed: 1.0, pf: 3.8 },
  { pos: [ 3.5,  3.5, -8], color: BLUE,   size: 0.35, speed: 1.3, pf: 4.5, hasRing: true },
  { pos: [-5.0, -3.5, -7], color: PINK,   size: 0.5,  speed: 0.8, pf: 3.2 },
];

/* ── Scene ──────────────────────────────────────────────────── */
function Scene({ scrollY }: { scrollY: MotionValue<number> }) {
  return (
    <>
      {/* Realistic Space Lighting */}
      {/* Very low ambient light to create deep shadows on the unlit sides */}
      <ambientLight intensity={0.05} />
      
      {/* Main "Sun" light providing strong directional illumination */}
      <directionalLight position={[10, 10, 10]} intensity={2.5} color="#ffffff" />
      
      {/* Subtle rim light from the opposite side to prevent total darkness on edges */}
      <directionalLight position={[-10, -10, -10]} intensity={0.2} color={PURPLE} />

      {/* Realistic Starfield background */}
      <Stars radius={100} depth={50} count={3500} factor={4} saturation={0} fade speed={1.5} />
      
      {PLANETS.map((s, i) => (
        <Planet
          key={i}
          position={s.pos}
          color={s.color}
          size={s.size}
          speed={s.speed}
          parallaxFactor={s.pf}
          hasRing={s.hasRing}
          hasMoon={s.hasMoon}
          scrollY={scrollY}
        />
      ))}
    </>
  );
}

/* ── Export ─────────────────────────────────────────────────── */
export default function Scene3D() {
  const { scrollY } = useScroll();

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        <Scene scrollY={scrollY} />
      </Canvas>
    </div>
  );
}
