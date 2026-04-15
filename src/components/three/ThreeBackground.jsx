import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ── Rotating star field ─────────────────────────────── */
function StarField() {
  const ref = useRef();
  const sphere = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000 * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 300;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.04;
      ref.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#ffffff" size={0.15} sizeAttenuation depthWrite={false} opacity={0.5} />
    </Points>
  );
}

/* ── Colored floating particles ───────────────────────── */
function ColorParticles() {
  const ref = useRef();
  const { positions, colors } = useMemo(() => {
    const count = 800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#00d4ff'),
      new THREE.Color('#7c5af5'),
      new THREE.Color('#ff3d8f'),
      new THREE.Color('#00ff88'),
    ];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.3} vertexColors transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

/* ── Floating wireframe geometry ──────────────────────── */
function FloatingShape({ position, geometry, color, speed = 1, wireframe = true }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime();
      ref.current.rotation.x += 0.004 * speed;
      ref.current.rotation.y += 0.006 * speed;
      ref.current.position.y = position[1] + Math.sin(t * 0.5 * speed) * 0.7;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      {geometry}
      {wireframe ? (
        <meshBasicMaterial color={color} wireframe transparent opacity={0.15} />
      ) : (
        <meshPhongMaterial color={color} transparent opacity={0.06} />
      )}
    </mesh>
  );
}

/* ── Background wireframe sphere ─────────────────────── */
function BackgroundSphere() {
  const ref = useRef();
  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.0006;
      ref.current.rotation.x += 0.0002;
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[26, 28, 28]} />
      <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.025} />
    </mesh>
  );
}

/* ── Camera parallax ──────────────────────────────────── */
function CameraRig() {
  const { camera } = { camera: null };
  // handled by mouse event below
  return null;
}

/* ── Main exported component ─────────────────────────── */
export default function ThreeBackground() {
  return (
    <div id="three-bg" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} color="#112244" />
        <pointLight position={[10, 10, 10]} color="#00d4ff" intensity={1.5} distance={80} />
        <pointLight position={[-10, -5, 5]} color="#7c5af5" intensity={1} distance={80} />

        <StarField />
        <ColorParticles />
        <BackgroundSphere />

        <FloatingShape position={[-14, 5, -8]} geometry={<icosahedronGeometry args={[1.4, 1]} />} color="#00d4ff" speed={0.8} />
        <FloatingShape position={[14, -4, -6]} geometry={<octahedronGeometry args={[1.2]} />} color="#7c5af5" speed={1.2} />
        <FloatingShape position={[-10, -7, -10]} geometry={<tetrahedronGeometry args={[1.6]} />} color="#ff3d8f" speed={0.6} wireframe={false} />
        <FloatingShape position={[10, 6, -5]} geometry={<icosahedronGeometry args={[0.9, 0]} />} color="#00ff88" speed={1.5} />
        <FloatingShape position={[0, -9, -14]} geometry={<octahedronGeometry args={[0.8]} />} color="#00d4ff" speed={0.9} />
        <FloatingShape position={[-6, 8, -12]} geometry={<torusGeometry args={[1.2, 0.3, 8, 24]} />} color="#7c5af5" speed={0.7} />
        <FloatingShape position={[7, -2, -8]} geometry={<icosahedronGeometry args={[1.1, 1]} />} color="#ffb800" speed={1.1} />
      </Canvas>
    </div>
  );
}
