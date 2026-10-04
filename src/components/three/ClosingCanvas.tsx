import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function AmbientHalo() {
  const ringRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.1 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 2.4;
      arr[i * 3 + 2] = Math.sin(theta) * r - 1.5;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.14;
      ringRef.current.rotation.y = THREE.MathUtils.lerp(ringRef.current.rotation.y, state.pointer.x * 0.25, delta * 2);
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z = -t * 0.18;
      ringInnerRef.current.rotation.x = THREE.MathUtils.lerp(
        ringInnerRef.current.rotation.x,
        Math.PI / 3 + state.pointer.y * 0.2,
        delta * 2
      );
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.04;
    }
  });

  return (
    <group position={[0, 0, -0.5]}>
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[2.35, 0.01, 12, 96]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.22} />
      </mesh>
      <mesh ref={ringInnerRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[1.72, 0.008, 12, 84]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.24} />
      </mesh>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#93C5FD" transparent opacity={0.55} sizeAttenuation />
      </points>
    </group>
  );
}

export default function ClosingCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-75" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <AmbientHalo />
      </Canvas>
    </div>
  );
}
