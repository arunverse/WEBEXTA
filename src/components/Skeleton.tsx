import React from 'react';
import { motion } from 'motion/react';

interface SkeletonProps {
  className?: string;
  count?: number;
}

export function Skeleton({ className = "", count = 1 }: SkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div 
          key={i} 
          className={`relative overflow-hidden bg-white/5 rounded-lg ${className}`}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </div>
      ))}
    </>
  );
}

export function InsightSkeleton() {
  return (
    <div className="bg-[#050505]/70 border border-white/10 rounded-[2rem] p-8 flex flex-col h-[400px]">
      <Skeleton className="w-full aspect-video rounded-2xl mb-8" />
      <Skeleton className="w-1/3 h-4 mb-4" />
      <Skeleton className="w-full h-8 mb-4" />
      <Skeleton className="w-4/5 h-4 mb-8" />
      <div className="mt-auto pt-6 border-t border-white/10 flex justify-between">
        <Skeleton className="w-24 h-4" />
        <Skeleton className="w-8 h-8 rounded-full" />
      </div>
    </div>
  );
}
