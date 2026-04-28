import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, RoundedBox, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function ParticleSwarm() {
  const ref = useRef<THREE.Points>(null);
  
  // Generate random points in a sphere
  const [positions] = useMemo(() => {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos((Math.random() * 2) - 1);
      const r = 15 + Math.random() * 10; // pushed further back
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return [positions];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.02;
    ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#5B8CFF"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

function AdvancedRobot() {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const eyeMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const target = new THREE.Vector3();

  useFrame((state) => {
    if (!groupRef.current || !headRef.current) return;
    
    const t = state.clock.getElapsedTime();
    
    // Smooth floating for the entire bust
    groupRef.current.position.y = Math.sin(t * 1.5) * 0.2 - 1.5;
    
    // Calculate cursor position in 3D space
    const mouseX = (state.pointer.x * state.viewport.width) / 2;
    const mouseY = (state.pointer.y * state.viewport.height) / 2;
    
    // Target position for the robot to look at (projected forward)
    target.lerp(new THREE.Vector3(mouseX * 1.5, mouseY * 1.5, 15), 0.08);
    headRef.current.lookAt(target);
    
    // Add subtle tilt based on movement for realism
    headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -state.pointer.x * 0.15, 0.1);

    // Pulse the eye glow
    if (eyeMaterialRef.current) {
      eyeMaterialRef.current.emissiveIntensity = 4 + Math.sin(t * 4) * 1.5;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.8, -3]} scale={1.8}>
      <group ref={headRef}>
        {/* Main Cranium - Sleek Dark Metal with Clearcoat for 4K HD look */}
        <RoundedBox args={[3.5, 4, 4.5]} radius={0.8} smoothness={12} position={[0, 0, 0]}>
          <meshPhysicalMaterial 
            color="#0a0a0f" 
            metalness={0.9} 
            roughness={0.2} 
            clearcoat={1.0}
            clearcoatRoughness={0.1}
            envMapIntensity={3.0}
          />
        </RoundedBox>

        {/* Front Face Plate - Darker, highly reflective */}
        <RoundedBox args={[3.6, 2.5, 3]} radius={0.4} smoothness={8} position={[0, -0.2, 1]}>
          <meshPhysicalMaterial 
            color="#050508" 
            metalness={1} 
            roughness={0.1} 
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            envMapIntensity={4.0}
          />
        </RoundedBox>

        {/* Horizontal Blue Visor (The Eye) */}
        <mesh position={[0, 0.2, 2.55]}>
          <boxGeometry args={[3.2, 0.4, 0.1]} />
          <meshStandardMaterial 
            ref={eyeMaterialRef}
            color="#5B8CFF" 
            emissive="#5B8CFF" 
            emissiveIntensity={5} 
            toneMapped={false} 
          />
        </mesh>

        {/* Inner glowing core of the eye (White hot center) */}
        <mesh position={[0, 0.2, 2.6]}>
          <boxGeometry args={[2.8, 0.1, 0.05]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#ffffff" 
            emissiveIntensity={4} 
            toneMapped={false} 
          />
        </mesh>

        {/* Jaw / Lower Face Detail */}
        <RoundedBox args={[2.8, 1, 3.5]} radius={0.2} smoothness={8} position={[0, -1.8, 0.5]}>
          <meshPhysicalMaterial 
            color="#0a0a0f" 
            metalness={0.85} 
            roughness={0.3} 
            clearcoat={0.5}
            clearcoatRoughness={0.2}
          />
        </RoundedBox>

        {/* Cheekbone details */}
        <RoundedBox args={[3.8, 0.5, 2]} radius={0.1} smoothness={4} position={[0, -0.8, 1.2]}>
          <meshPhysicalMaterial color="#111118" metalness={0.9} roughness={0.2} clearcoat={1} />
        </RoundedBox>

        {/* Side Earpieces/Sensors */}
        <mesh position={[-1.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.2, 1.2, 0.4, 64]} />
          <meshPhysicalMaterial color="#050508" metalness={0.95} roughness={0.15} clearcoat={1} />
        </mesh>
        <mesh position={[1.85, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[1.2, 1.2, 0.4, 64]} />
          <meshPhysicalMaterial color="#050508" metalness={0.95} roughness={0.15} clearcoat={1} />
        </mesh>

        {/* Earpiece Glowing Rings (Purple accent) */}
        <mesh position={[-2.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.8, 0.05, 32, 64]} />
          <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={4} toneMapped={false} />
        </mesh>
        <mesh position={[2.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.8, 0.05, 32, 64]} />
          <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={4} toneMapped={false} />
        </mesh>
        
        {/* Inner Earpiece Details */}
        <mesh position={[-2.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
          <meshStandardMaterial color="#5B8CFF" emissive="#5B8CFF" emissiveIntensity={2} toneMapped={false} />
        </mesh>
        <mesh position={[2.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 32]} />
          <meshStandardMaterial color="#5B8CFF" emissive="#5B8CFF" emissiveIntensity={2} toneMapped={false} />
        </mesh>

        {/* Top Vents/Details */}
        <mesh position={[0, 2.05, -0.5]}>
          <boxGeometry args={[1.5, 0.1, 2]} />
          <meshPhysicalMaterial color="#000000" metalness={0.9} roughness={0.5} />
        </mesh>
        
        {/* Forehead glowing accent */}
        <mesh position={[0, 1.5, 2.1]}>
          <boxGeometry args={[0.5, 0.05, 0.1]} />
          <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </group>

      {/* Neck (Stays relatively static, head rotates above it) */}
      <mesh position={[0, -2.5, -1]}>
        <cylinderGeometry args={[1.2, 1.5, 2, 64]} />
        <meshPhysicalMaterial color="#0a0a0f" metalness={0.9} roughness={0.3} clearcoat={0.8} />
      </mesh>
      
      {/* Neck glowing accents */}
      <mesh position={[0, -2, -1]}>
        <torusGeometry args={[1.25, 0.03, 16, 64]} />
        <meshStandardMaterial color="#5B8CFF" emissive="#5B8CFF" emissiveIntensity={3} toneMapped={false} />
      </mesh>
      <mesh position={[0, -2.5, -1]}>
        <torusGeometry args={[1.4, 0.03, 16, 64]} />
        <meshStandardMaterial color="#5B8CFF" emissive="#5B8CFF" emissiveIntensity={3} toneMapped={false} />
      </mesh>
      <mesh position={[0, -3.0, -1]}>
        <torusGeometry args={[1.55, 0.03, 16, 64]} />
        <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={3} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <fog attach="fog" args={['#0A0A0A', 10, 40]} />
        
        {/* HD Lighting Setup */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={1.5} color="#5B8CFF" />
        <Environment preset="city" />

        <ParticleSwarm />
        <Sparkles count={100} scale={25} size={2} speed={0.4} opacity={0.3} color="#5B8CFF" />
        <AdvancedRobot />
      </Canvas>
    </div>
  );
}
