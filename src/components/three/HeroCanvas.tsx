import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  void main() {
    vNormal = normalize(normalMatrix * normal);

    // Smooth multi-harmonic surface displacement for organic architectural motion
    float wave1 = sin(position.x * 2.4 + uTime * 0.9) * cos(position.y * 2.2 - uTime * 0.7);
    float wave2 = sin(position.z * 2.8 + uTime * 1.15) * 0.5;
    float displacement = (wave1 + wave2) * (0.065 + uHover * 0.035);
    vDisplacement = displacement;

    vec3 displaced = position + normal * displacement;
    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vPosition = (viewMatrix * worldPos).xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;

  void main() {
    vec3 viewDir = normalize(-vPosition);
    vec3 normal = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.75);
    float crest = smoothstep(-0.08, 0.11, vDisplacement);

    vec3 baseDeep = vec3(0.035, 0.055, 0.13);
    vec3 cobalt = vec3(0.22, 0.74, 0.97);
    vec3 violet = vec3(0.54, 0.36, 0.96);

    vec3 accentMix = mix(cobalt, violet, 0.5 + 0.5 * sin(uTime * 0.4 + vPosition.y));
    vec3 color = mix(baseDeep, accentMix * 0.42, crest * 0.55);
    color += accentMix * fresnel * (1.05 + uHover * 0.35);

    gl_FragColor = vec4(color, 0.94);
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  uniform float uPixelRatio;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aScale * uPixelRatio * (18.0 / -mvPosition.z);
    vAlpha = smoothstep(-14.0, -2.0, mvPosition.z) * 0.75;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float strength = smoothstep(0.5, 0.05, dist);
    vec3 col = mix(vec3(0.22, 0.74, 0.97), vec3(0.65, 0.55, 0.98), gl_PointCoord.x);
    gl_FragColor = vec4(col, strength * vAlpha);
  }
`;

interface OrbitalCoreProps {
  isMobile: boolean;
}

function OrbitalCore({ isMobile }: OrbitalCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const node1Ref = useRef<THREE.Mesh>(null);
  const node2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const hoverTarget = useRef(0);
  const { viewport } = useThree();

  const coreUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
    }),
    []
  );

  const particleData = useMemo(() => {
    const count = isMobile ? 140 : 280;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 2.6 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.2;
      scales[i] = 1.4 + Math.random() * 2.4;
    }

    return { positions, scales };
  }, [isMobile]);

  const particleUniforms = useMemo(
    () => ({
      uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 1.75) : 1 },
    }),
    []
  );

  // Offset sculpture right on desktop so hero copy on the left reads effortlessly
  const baseOffsetX = viewport.width > 7.5 ? 1.85 : 0;
  const baseScale = viewport.width > 7.5 ? 1.0 : 0.76;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const scrollProgress =
      typeof window !== 'undefined' ? Math.min(window.scrollY / Math.max(window.innerHeight, 600), 1.2) : 0;

    coreUniforms.uTime.value = t;
    coreUniforms.uHover.value = THREE.MathUtils.lerp(coreUniforms.uHover.value, hoverTarget.current, delta * 4);

    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.38 + t * 0.12;
      const targetRotX = -state.pointer.y * 0.25 + scrollProgress * 0.35;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 3);

      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        baseOffsetX + state.pointer.x * 0.18,
        delta * 3
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        Math.sin(t * 0.7) * 0.08 + state.pointer.y * 0.14 - scrollProgress * 0.45,
        delta * 3
      );
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, -scrollProgress * 1.6, delta * 3);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.14;
      cageRef.current.rotation.z = t * 0.08;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
    }

    if (node1Ref.current) {
      const a1 = t * 0.85;
      node1Ref.current.position.set(Math.cos(a1) * 2.15, Math.sin(a1) * 2.15, 0);
    }

    if (node2Ref.current) {
      const a2 = -t * 0.65 + 1.4;
      node2Ref.current.position.set(Math.cos(a2) * 2.55, Math.sin(a2) * 2.55, 0);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025 + state.pointer.x * 0.06;
      particlesRef.current.rotation.x = state.pointer.y * 0.04;
    }
  });

  return (
    <>
      <group
        ref={groupRef}
        position={[baseOffsetX, 0, 0]}
        scale={baseScale}
        onPointerOver={() => {
          hoverTarget.current = 1;
        }}
        onPointerOut={() => {
          hoverTarget.current = 0;
        }}
      >
        {/* Sculptural Shader Core */}
        <mesh>
          <icosahedronGeometry args={[1.28, isMobile ? 4 : 5]} />
          <shaderMaterial
            vertexShader={CORE_VERTEX_SHADER}
            fragmentShader={CORE_FRAGMENT_SHADER}
            uniforms={coreUniforms}
            transparent
          />
        </mesh>

        {/* Outer Geodesic Wireframe Shell */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.64, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Primary Tilted Orbital Ring + Telemetry Node */}
        <group rotation={[Math.PI / 3.1, Math.PI / 7, 0]}>
          <mesh ref={ring1Ref}>
            <torusGeometry args={[2.15, 0.008, 12, 96]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.34} />
          </mesh>
          <mesh ref={node1Ref}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color="#38BDF8" />
          </mesh>
        </group>

        {/* Secondary Cross Orbital Ring + Telemetry Node */}
        <group rotation={[-Math.PI / 2.6, -Math.PI / 5, Math.PI / 6]}>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[2.55, 0.007, 12, 96]} />
            <meshBasicMaterial color="#8B5CF6" transparent opacity={0.28} />
          </mesh>
          <mesh ref={node2Ref}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshBasicMaterial color="#A78BFA" />
          </mesh>
        </group>
      </group>

      {/* Depth Particle Field */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleData.positions.length / 3}
            array={particleData.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aScale"
            count={particleData.scales.length}
            array={particleData.scales}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={PARTICLE_VERTEX_SHADER}
          fragmentShader={PARTICLE_FRAGMENT_SHADER}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

interface HeroCanvasProps {
  isMobile: boolean;
}

export default function HeroCanvas({ isMobile }: HeroCanvasProps) {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 5, 4]} intensity={1.1} color="#38BDF8" />
        <directionalLight position={[-4, -3, 2]} intensity={0.7} color="#8B5CF6" />
        <OrbitalCore isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
