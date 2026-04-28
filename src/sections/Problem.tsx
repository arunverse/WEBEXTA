import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function Problem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-24 relative w-full flex items-center justify-center min-h-[40vh] bg-transparent">
      <motion.div style={{ y, opacity }} className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-display font-light leading-tight text-white/80 mb-12">
          Many businesses are <span className="text-white font-bold">digitally broken</span>. <br className="hidden md:block" />
          They rely on manual labor, disconnected tools, and outdated marketing.
        </h2>
      </motion.div>
    </section>
  );
}
