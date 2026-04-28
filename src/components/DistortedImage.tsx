import { useState } from 'react';

export default function DistortedImage({ src, alt, className, children }: { src: string, alt: string, className?: string, children?: React.ReactNode }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="hover"
    >
      {/* High-performance CSS Image Replacement */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <img 
          src={src} 
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] ${isHovered ? 'scale-110 blur-sm saturate-150' : 'scale-100 blur-none saturate-100'}`}
        />
        {/* RGB Shift Illusion Overlay */}
        <div className={`absolute inset-0 mix-blend-screen bg-neon-blue/20 transition-opacity duration-1000 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`absolute inset-0 mix-blend-multiply bg-neon-purple/20 transition-opacity duration-1000 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>
      
      {/* Dark overlay to ensure content readability */}
      <div className={`absolute inset-0 transition-colors duration-1000 z-0 pointer-events-none ${isHovered ? 'bg-[#0A0A0A]/80' : 'bg-[#0A0A0A]/70'}`} />
      
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
      
      {/* Fallback/Screen reader text */}
      <span className="sr-only">{alt}</span>
    </div>
  );
}
