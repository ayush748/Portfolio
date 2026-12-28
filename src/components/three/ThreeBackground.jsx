<<<<<<< HEAD
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Flowing 3D digital wave mesh ───────────────────────────── */
function WaveGrid() {
  const ref = useRef();
  const { positions, colors, baseY } = useMemo(() => {
    const cols = 42;
    const rows = 24;
    const spacingX = 1.65;
    const spacingZ = 1.55;
    const count = cols * rows;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const y0 = new Float32Array(count);

    const cLime = new THREE.Color('#b8ff38');
    const cBlue = new THREE.Color('#64a3ff');
    const cViolet = new THREE.Color('#9e7bff');
    const tmp = new THREE.Color();

    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - cols / 2) * spacingX;
        const z = (r - rows / 2) * spacingZ - 10;
        const y = -9.5;
        pos[i * 3] = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        y0[i] = y;

        const t = c / (cols - 1);
        if (t < 0.5) {
          tmp.copy(cLime).lerp(cBlue, t * 2);
        } else {
          tmp.copy(cBlue).lerp(cViolet, (t - 0.5) * 2);
        }
        col[i * 3] = tmp.r;
        col[i * 3 + 1] = tmp.g;
        col[i * 3 + 2] = tmp.b;
        i++;
      }
    }
    return { positions: pos, colors: col, baseY: y0 };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * 0.75;
    const attr = ref.current.geometry.attributes.position;
    const arr = attr.array;
    for (let i = 0; i < baseY.length; i++) {
      const x = arr[i * 3];
      const z = arr[i * 3 + 2];
      arr[i * 3 + 1] =
        baseY[i] + Math.sin(x * 0.18 + t) * 1.15 + Math.cos(z * 0.22 + t * 0.8) * 0.9;
    }
    attr.needsUpdate = true;
=======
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
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
<<<<<<< HEAD
      <pointsMaterial
        size={0.19}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
=======
      <pointsMaterial size={0.3} vertexColors transparent opacity={0.65} sizeAttenuation />
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
    </points>
  );
}

<<<<<<< HEAD
/* ── Connected 3D constellation network ─────────────────────── */
function Constellation() {
  const groupRef = useRef();
  const { nodePos, nodeColors, edgePos } = useMemo(() => {
    const count = 46;
    const nodes = [];
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#b8ff38'),
      new THREE.Color('#64a3ff'),
      new THREE.Color('#9e7bff'),
    ];

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 44;
      const y = (Math.random() - 0.5) * 26 + 2;
      const z = (Math.random() - 0.5) * 22 - 12;
      nodes.push([x, y, z]);
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const edges = [];
    const maxDist = 9.5;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = nodes[i][0] - nodes[j][0];
        const dy = nodes[i][1] - nodes[j][1];
        const dz = nodes[i][2] - nodes[j][2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < maxDist) {
          edges.push(...nodes[i], ...nodes[j]);
        }
      }
    }

    return {
      nodePos: pos,
      nodeColors: col,
      edgePos: new Float32Array(edges),
    };
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.032;
    groupRef.current.rotation.x = Math.sin(t * 0.06) * 0.05;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edgePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#64a3ff" transparent opacity={0.18} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
          <bufferAttribute attach="attributes-color" args={[nodeColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.34}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* ── Floating glowing wireframe polyhedra ───────────────────── */
function FloatingArtifact({ position, geometry, color, speed = 1 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.x = t * 0.14 * speed;
    ref.current.rotation.y = t * 0.2 * speed;
    ref.current.position.y = position[1] + Math.sin(t * 0.45 * speed + position[0]) * 1.1;
=======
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
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
  });

  return (
    <mesh ref={ref} position={position}>
      {geometry}
<<<<<<< HEAD
      <meshBasicMaterial color={color} wireframe transparent opacity={0.26} />
=======
      {wireframe ? (
        <meshBasicMaterial color={color} wireframe transparent opacity={0.15} />
      ) : (
        <meshPhongMaterial color={color} transparent opacity={0.06} />
      )}
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
    </mesh>
  );
}

<<<<<<< HEAD
/* ── Distant atmospheric starfield ──────────────────────────── */
function StarDust() {
  const ref = useRef();
  const positions = useMemo(() => {
    const count = 800;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 95;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 65;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50 - 15;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.getElapsedTime() * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#d8e0ea"
        size={0.12}
        transparent
        opacity={0.42}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── Smooth mouse-tracking parallax camera ──────────────────── */
function CameraParallax({ pointerRef }) {
  useFrame(({ camera }) => {
    const px = pointerRef.current?.x || 0;
    const py = pointerRef.current?.y || 0;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px * 3.0, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -py * 1.8, 0.035);
    camera.lookAt(0, -1, -10);
  });
  return null;
}

export default function ThreeBackground() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    setEnabled(true);

    const onMove = (e) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      id="three-bg"
      className="no-print"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background:
          'radial-gradient(ellipse 65% 45% at 78% 18%, rgba(100,163,255,0.09), transparent 70%), radial-gradient(ellipse 55% 40% at 15% 82%, rgba(184,255,56,0.075), transparent 72%)',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 22], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <StarDust />
        <Constellation />
        <WaveGrid />

        <FloatingArtifact
          position={[-16, 8, -10]}
          geometry={<icosahedronGeometry args={[2.3, 1]} />}
          color="#b8ff38"
          speed={0.65}
        />
        <FloatingArtifact
          position={[16, 5, -9]}
          geometry={<torusKnotGeometry args={[1.4, 0.32, 64, 10]} />}
          color="#64a3ff"
          speed={0.45}
        />
        <FloatingArtifact
          position={[-13, -4, -14]}
          geometry={<octahedronGeometry args={[1.8, 0]} />}
          color="#9e7bff"
          speed={0.85}
        />
        <FloatingArtifact
          position={[13, -5, -13]}
          geometry={<torusGeometry args={[1.9, 0.25, 10, 32]} />}
          color="#b8ff38"
          speed={0.7}
        />

        <CameraParallax pointerRef={pointerRef} />
=======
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
>>>>>>> 6fee0f44cbd8057e8fa735cf4e46d8db5fb681ae
      </Canvas>
    </div>
  );
}
