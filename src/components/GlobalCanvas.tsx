import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Sparkles } from '@react-three/drei';
import DataPrism from './DataPrism';

export default function GlobalCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 45 }} 
        dpr={isMobile ? 1 : [1, 1.5]} // Strictly 1:1 on mobile to save GPU
        gl={{ 
          alpha: true, 
          antialias: false, 
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }}
        eventSource={document.getElementById('root') || undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={1.5} color="#5B8CFF" />
        <Environment preset="city" resolution={isMobile ? 64 : 256} /> 
        
        <Sparkles 
          count={isMobile ? 30 : 80} 
          scale={20} 
          size={isMobile ? 1.5 : 2} 
          speed={0.4} 
          opacity={0.2} 
          color="#5B8CFF" 
        />
        <DataPrism isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
