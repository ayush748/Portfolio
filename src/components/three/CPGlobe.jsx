import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function GlobeMesh() {
  const meshRef = useRef();
  const wireRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) meshRef.current.rotation.y = t * 0.2;
    if (wireRef.current) wireRef.current.rotation.y = t * 0.15;
  });

  return (
    <>
      {/* Core globe */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhongMaterial color="#050814" emissive="#001133" shininess={40} transparent opacity={0.97} />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.01, 22, 22]} />
        <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Glow shell */}
      <mesh>
        <sphereGeometry args={[1.14, 32, 32]} />
        <meshBasicMaterial color="#7c5af5" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>

      {/* Equator ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.004, 8, 80]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.55} />
      </mesh>

      {/* Latitude rings */}
      {[30, -30, 60, -60].map((lat, i) => {
        const r = Math.cos((lat * Math.PI) / 180);
        const y = Math.sin((lat * Math.PI) / 180);
        return (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]} position={[0, y, 0]}>
            <torusGeometry args={[r, 0.003, 8, 80]} />
            <meshBasicMaterial color="#7c5af5" transparent opacity={0.2} />
          </mesh>
        );
      })}

      {/* Data points on surface */}
      <DataDots />
    </>
  );
}

function DataDots() {
  const ref = useRef();
  const { positions, colors } = (() => {
    const count = 200;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#00d4ff'),
      new THREE.Color('#7c5af5'),
      new THREE.Color('#ff3d8f'),
      new THREE.Color('#00ff88'),
    ];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      pos[i * 3] = 1.02 * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = 1.02 * Math.cos(phi);
      pos[i * 3 + 2] = 1.02 * Math.sin(phi) * Math.sin(theta);
      const c = palette[i % palette.length];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  })();

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors />
    </points>
  );
}

export default function CPGlobe() {
  return (
    <div style={{ width: '100%', height: '300px', cursor: 'grab' }}>
      <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={3} color="#112244" />
        <pointLight position={[3, 3, 3]} color="#00d4ff" intensity={2.5} distance={12} />
        <pointLight position={[-3, -2, 2]} color="#7c5af5" intensity={2} distance={12} />
        <GlobeMesh />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
