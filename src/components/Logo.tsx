
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Ebexta Icon */}
      <div className="relative w-9 h-9 flex-shrink-0">
        <img
          src="/ebexta-icon.png"
          alt="Ebexta Icon"
          className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(0,243,255,0.3)]"
        />
      </div>

      {showText && (
        <img
          src="/ebexta-logo.png"
          alt="EBEXTA"
          className="h-6 object-contain"
          style={{ filter: 'brightness(1.05) contrast(1.1)' }}
        />
      )}
    </div>
  );
}
