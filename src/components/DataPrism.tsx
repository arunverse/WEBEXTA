import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MeshTransmissionMaterial, Points, PointMaterial, Line } from '@react-three/drei';
import * as THREE from 'three';
import { usePrismStore } from '../store/usePrismStore';

// The hidden Neural Network revealed when shattered
function NeuralCore({ visible, isMobile }: { visible: boolean, isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Generate random points for the network
  const { points, lines } = useMemo(() => {
    const pts = [];
    const lns = [];
    const ptCount = isMobile ? 20 : 50; // Much fewer points on mobile
    for (let i = 0; i < ptCount; i++) {
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3
      );
      pts.push(v);
    }
    
    // Connect close points
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.2) {
          lns.push([pts[i], pts[j]]);
        }
      }
    }
    
    const positions = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    });
    
    return { points: positions, lines: lns };
  }, [isMobile]);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    groupRef.current.rotation.x = state.clock.elapsedTime * 0.1;
    
    // Fade in/out based on visibility
    const targetScale = visible ? 1 : 0.01;
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <group ref={groupRef}>
      <Points positions={points} stride={3}>
        <PointMaterial transparent color="#5B8CFF" size={isMobile ? 0.07 : 0.1} sizeAttenuation={true} depthWrite={false} blending={THREE.AdditiveBlending} />
      </Points>
      {lines.map((line, i) => (
        <Line key={i} points={line} color="#9B5CFF" opacity={0.3} transparent lineWidth={isMobile ? 0.5 : 1} />
      ))}
    </group>
  );
}

export default function DataPrism({ isMobile = false }: { isMobile?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const shardsRef = useRef<THREE.Group>(null);
  const { viewport, camera } = useThree();
  
  const isHovered = usePrismStore((state) => state.isHovered);
  const isClicked = usePrismStore((state) => state.isClicked);

  // Generate shard data
  const shards = useMemo(() => {
    const s = [];
    for (let i = 0; i < (isMobile ? 3 : 4); i++) { 
      s.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ).normalize(),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale: 0.8 + Math.random() * 1.5,
        speed: 0.5 + Math.random() * 1.5
      });
    }
    return s;
  }, [isMobile]);

  useFrame((state) => {
    if (!groupRef.current || !shardsRef.current) return;
    
    const t = state.clock.getElapsedTime();
    const scrollY = window.scrollY;
    
    let targetX = 0;
    let targetY = 0;
    let targetZ = 0;

    if (isClicked) {
      targetZ = camera.position.z - 1;
    } else if (isHovered && !isMobile) { // Disable mouse pull on mobile
      const mouseX = (state.pointer.x * viewport.width) / 2;
      const mouseY = (state.pointer.y * viewport.height) / 2;
      targetX = mouseX;
      targetY = mouseY;
      targetZ = 2;
    } else {
      targetY = Math.sin(t) * 0.5 + Math.sin(scrollY * 0.002) * 1.5;
      targetX = Math.cos(scrollY * 0.002) * 1.5;
      
      const mouseX = (state.pointer.x * viewport.width) / 2;
      const mouseY = (state.pointer.y * viewport.height) / 2;
      targetX = THREE.MathUtils.lerp(targetX, mouseX * 0.2, 0.1);
      targetY = THREE.MathUtils.lerp(targetY, mouseY * 0.2 + targetY, 0.1);
    }

    groupRef.current.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.05);
    
    const targetRotY = t * 0.1 + scrollY * 0.001;
    const targetRotX = t * 0.05 + scrollY * 0.0005;
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.1);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.1);

    const scrollSpread = Math.sin(scrollY * 0.001) * 0.5;
    const explosionFactor = isHovered ? 3 : scrollSpread; 
    
    shardsRef.current.children.forEach((child, i) => {
      const shardData = shards[i];
      const targetPos = shardData.position.clone().multiplyScalar(explosionFactor);
      child.position.lerp(targetPos, 0.08);
      
      if (isHovered) {
        child.rotation.x += 0.01 * shardData.speed;
        child.rotation.y += 0.01 * shardData.speed;
      } else {
        child.rotation.x = THREE.MathUtils.lerp(child.rotation.x, shardData.rotation.x, 0.05);
        child.rotation.y = THREE.MathUtils.lerp(child.rotation.y, shardData.rotation.y, 0.05);
      }
    });
  });

  return (
    <group ref={groupRef} scale={isMobile ? 1 : 1.5}>
      <NeuralCore visible={isHovered} isMobile={isMobile} />
      
      <group ref={shardsRef}>
        {shards.map((shard, i) => (
          <mesh key={i} scale={shard.scale}>
            <icosahedronGeometry args={[1, 0]} />
            {isMobile ? (
              // Simple, low-cost material for mobile
              <meshPhysicalMaterial 
                color="#ffffff"
                transparent
                opacity={0.3}
                roughness={0}
                metalness={1}
                clearcoat={1}
              />
            ) : (
              <MeshTransmissionMaterial 
                resolution={128} 
                transmission={0.9}
                samples={1}
                thickness={1.5}
                chromaticAberration={0.5}
                anisotropy={0.1}
                distortion={0.1}
                distortionScale={0.5}
                iridescence={0.5}
                iridescenceIOR={1.5}
                color="#ffffff"
                attenuationColor="#5B8CFF"
                attenuationDistance={2}
              />
            )}
          </mesh>
        ))}
      </group>
    </group>
  );
}
