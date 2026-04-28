import { motion } from 'motion/react';

export default function MissionVision() {
  return (
    <section className="py-20 relative w-full bg-transparent overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-neon-blue/10 blur-[120px] rounded-full" />
        <div className="absolute top-[60%] -right-[10%] w-[40%] h-[40%] bg-neon-purple/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-14 text-center">
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight"
        >
          Build systems that run and grow your business. <br />
          <span className="text-gradient">The system behind every modern business.</span>
        </motion.h3>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="relative"
          >
            <div className="absolute -left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-blue to-transparent hidden md:block" />
            <span className="text-xs font-mono text-neon-blue tracking-widest uppercase mb-4 block">Our Mission</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tighter mb-6">
              ENGINEER SYSTEMS <br />
              <span className="text-white/50">WHERE TECHNOLOGY & GROWTH WORK AS ONE.</span>
            </h2>
            <div className="text-lg text-white/70 font-light leading-relaxed space-y-6">
              <p>
                EBEXTA exists to replace fragmented tools, disconnected marketing, and inefficient workflows with unified, intelligent systems.
              </p>
              <p>
                We design and build solutions where AI, automation, marketing, and product infrastructure work together—creating seamless ecosystems that not only run businesses efficiently but actively drive growth and revenue.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
            className="relative"
          >
            <div className="absolute -left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-purple to-transparent hidden md:block" />
            <span className="text-xs font-mono text-neon-purple tracking-widest uppercase mb-4 block">Our Vision</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tighter mb-6">
              POWER THE FUTURE <br />
              <span className="text-white/50">THROUGH INTELLIGENT, GROWTH-DRIVEN SYSTEMS.</span>
            </h2>
            <div className="text-lg text-white/70 font-light leading-relaxed space-y-6">
              <p>
                We envision a future where businesses no longer rely on manual effort, isolated tools, or disconnected marketing strategies.
              </p>
              <p>
                EBEXTA aims to lead this transformation by building invisible, intelligent ecosystems that combine automation, product infrastructure, and growth engines—operating seamlessly in the background to power decisions, amplify reach, and scale businesses globally.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
