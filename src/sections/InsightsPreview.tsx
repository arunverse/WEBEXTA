import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { insightsData } from '../data/insights';
import { usePrismStore } from '../store/usePrismStore';

export default function InsightsPreview() {
  const setHovered = usePrismStore((state) => state.setHovered);
  
  // Get latest 3 insights
  const latestInsights = insightsData.slice(0, 3);

  return (
    <section className="py-20 relative w-full bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
          >
            <span className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-4 block">RESEARCH</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter">
              LATEST <span className="text-gradient">INSIGHTS</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
          >
            <Link 
              to="/insights"
              className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors"
              data-cursor="hover"
            >
              <span className="font-mono text-sm tracking-widest">VIEW ALL RESEARCH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestInsights.map((insight, idx) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{ willChange: "transform, opacity" }}
            >
              <Link 
                to={`/insights/${insight.id}`}
                className="group flex flex-col h-full bg-[#050505]/70 backdrop-blur-3xl border border-white/10 rounded-[2rem] overflow-hidden hover:bg-[#111111]/80 hover:border-white/20 hover:shadow-[0_0_40px_rgba(91,140,255,0.15)] transition-all duration-500"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                data-cursor="hover"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-10" />

                {/* Image container */}
                <div className="w-full aspect-video overflow-hidden relative border-b border-white/10">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors z-10 duration-500" />
                  <img 
                    src={`${insight.img}?fm=webp`} 
                    alt={insight.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 z-20">
                     <span className="bg-[#050505]/70 backdrop-blur-xl text-white font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full border border-white/20 uppercase">
                      {insight.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow relative z-20">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-purple group-hover:bg-neon-blue transition-colors shadow-[0_0_10px_rgba(155,92,255,0.8)] group-hover:shadow-[0_0_10px_rgba(91,140,255,0.8)]" />
                    <span className="text-white/40 font-mono text-[10px] tracking-widest">{insight.date}</span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-display font-bold mb-4 leading-snug group-hover:text-white text-white/90 transition-colors line-clamp-3">
                    {insight.title}
                  </h3>
                  
                  <p className="text-white/50 text-sm leading-relaxed mb-8 flex-grow line-clamp-2">
                    {insight.excerpt}
                  </p>

                  <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between group-hover:border-white/20 transition-colors">
                    <span className="font-mono text-xs tracking-widest uppercase text-white/40 group-hover:text-neon-blue transition-colors">DECRYPT DATA</span>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-neon-blue group-hover:text-black transition-all duration-300 transform group-hover:rotate-0 -rotate-45">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
