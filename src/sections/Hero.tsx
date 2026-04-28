import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden bg-transparent">
      
      {/* LAYER 0: Background Text ("ENGINEER") */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-20 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[13vw] md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-[0.85] mb-6"
        >
          ENGINEER <br />
          <span className="text-gradient opacity-0">GROWTH.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 font-light"
        >
          EBEXTA builds intelligent systems that don't just operate businesses — they grow them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <div className="px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide">INITIATE SYSTEM</div>
          <div className="px-8 py-4 rounded-full glass text-white font-semibold tracking-wide border border-white/10">VIEW ARCHITECTURE</div>
        </motion.div>
      </div>

      {/* LAYER 2: Foreground Text ("GROWTH." and buttons) */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto mt-20 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[13vw] md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-[0.85] mb-6"
        >
          <span className="opacity-0">ENGINEER <br /></span>
          <span className="text-gradient">GROWTH.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 font-light pointer-events-auto"
        >
          EBEXTA builds intelligent systems that don't just operate businesses — they grow them.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-6 pointer-events-auto"
        >
          <Link 
            to="/contact"
            className="px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] transition-all duration-300"
            data-cursor="hover"
          >
            INITIATE SYSTEM
          </Link>
          <Link 
            to="/services"
            className="px-8 py-4 rounded-full glass text-white font-semibold tracking-wide border border-white/10 hover:-translate-y-2 hover:bg-white/10 hover:border-neon-blue/50 hover:shadow-[0_0_40px_rgba(91,140,255,0.6)] transition-all duration-300"
            data-cursor="hover"
          >
            VIEW ARCHITECTURE
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs font-mono text-white/40 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-neon-blue"
          />
        </div>
      </motion.div>
    </section>
  );
}
