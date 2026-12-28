import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function EngineeringArtifact({ pointerRef }) {
  const groupRef = useRef();
  const innerRef = useRef();
  const ringARef = useRef();
  const ringBRef = useRef();

  const nodePositions = useMemo(() => {
    const pts = [];
    const geo = new THREE.IcosahedronGeometry(1.65, 1);
    const pos = geo.attributes.position;
    const seen = new Set();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        pts.push(x, y, z);
      }
    }
    geo.dispose();
    return new Float32Array(pts);
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const px = pointerRef.current?.x || 0;
    const py = pointerRef.current?.y || 0;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, py * 0.35 + 0.18, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -px * 0.22, 0.05);
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.32;
      innerRef.current.rotation.x = t * 0.2;
    }
    if (ringARef.current) ringARef.current.rotation.z = t * 0.18;
    if (ringBRef.current) ringBRef.current.rotation.y = -t * 0.24;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial color="#b8ff38" wireframe transparent opacity={0.22} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#b8ff38" size={0.055} transparent opacity={0.85} sizeAttenuation />
      </points>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.88, 0]} />
        <meshBasicMaterial color="#64a3ff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#101318" emissive="#b8ff38" emissiveIntensity={0.32} roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.25, 0.006, 8, 96]} />
        <meshBasicMaterial color="#9e7bff" transparent opacity={0.42} />
      </mesh>
      <mesh ref={ringBRef} rotation={[Math.PI / 1.75, -0.5, 0]}>
        <torusGeometry args={[2.0, 0.005, 8, 96]} />
        <meshBasicMaterial color="#64a3ff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function HeroCore({ pointerRef }) {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '340px' }} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#b8ff38" />
        <pointLight position={[-5, -4, 3]} intensity={1.2} color="#64a3ff" />
        <EngineeringArtifact pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
