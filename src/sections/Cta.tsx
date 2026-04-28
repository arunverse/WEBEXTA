import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Cta() {
  return (
    <section id="cta" className="py-20 relative w-full overflow-hidden bg-transparent">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass p-12 md:p-24 rounded-[3rem] border border-white/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter mb-8">
            READY TO BUILD <br />
            <span className="text-gradient">YOUR SYSTEM?</span>
          </h2>
          
          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-12 font-light">
            Stop running a digitally broken business. Let us engineer your growth, automate your operations, and scale your brand.
          </p>
          
          <Link 
            to="/contact"
            className="inline-block px-10 py-5 rounded-full bg-white text-black font-bold tracking-wide hover:scale-105 transition-transform duration-300 text-lg"
            data-cursor="hover"
          >
            START THE TRANSFORMATION
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
