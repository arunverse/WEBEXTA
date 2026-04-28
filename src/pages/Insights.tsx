import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { usePrismStore } from '../store/usePrismStore';
import { insightsData } from '../data/insights';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { InsightSkeleton } from '../components/Skeleton';

export default function Insights() {
  const setHovered = usePrismStore((state) => state.setHovered);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = "EBEXTA Insights | Research & Intelligence Architecture";
    // Simulate data fetching robustly
    const timer = setTimeout(() => {
      try {
        if (!insightsData) throw new Error("Manifest not found");
        setIsLoading(false);
      } catch (err: any) {
        setError(err.message);
        setIsLoading(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-center">
        <div className="glass p-12 rounded-[2rem] border border-red-500/20 max-w-md">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-2xl font-display font-bold mb-4">Transmission Interrupted</h2>
          <p className="text-white/60 mb-8 font-mono text-sm leading-relaxed">
            The data stream at this node is currently unavailable. Error code: {error}
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 rounded-full bg-white text-black font-bold uppercase tracking-widest text-xs"
          >
            Reconnect
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-transparent min-h-screen pt-32 selection:bg-neon-blue/30 selection:text-white relative z-10">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 1, y: 0 }} // Point 6: Remove delay for LCP text
          className="mb-24"
        >
          <span className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-6 block">INSIGHTS // RESEARCH</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8 leading-tight">
            EBEXTA <span className="text-gradient">Research</span> <br />
            The Source.
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl font-light leading-relaxed mb-4">
            Decrypting the architecture of intelligence.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <InsightSkeleton />
            <InsightSkeleton />
            <InsightSkeleton />
          </div>
        ) : (
          <div className="mt-16">
            {/* Featured Article */}
            {insightsData.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mb-24"
              >
                <Link 
                  to={`/insights/${insightsData[0].id}`}
                  className="group flex flex-col lg:flex-row gap-8 lg:gap-16 items-center"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="w-full lg:w-3/5 aspect-video md:aspect-[4/3] lg:aspect-[16/9] overflow-hidden rounded-[2rem] relative">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-700" />
                    <img 
                      src={`${insightsData[0].img}?fm=webp`} // Point 5: Request WebP
                      alt={insightsData[0].title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                      referrerPolicy="no-referrer"
                      loading="eager" // Point 6: Eager load featured image
                    />
                    <div className="absolute top-6 left-6 z-20">
                       <span className="bg-[#050505]/70 backdrop-blur-xl text-white font-mono text-xs tracking-widest px-4 py-2 rounded-full border border-white/10 uppercase">
                        LATEST RESEARCH
                      </span>
                    </div>
                  </div>

                  <div className="w-full lg:w-2/5 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-neon-blue font-mono text-xs tracking-widest uppercase">{insightsData[0].category}</span>
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      <span className="text-white/40 font-mono text-xs">{insightsData[0].date}</span>
                    </div>
                    
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-[1.1] mb-6 group-hover:text-neon-blue transition-colors duration-500">
                      {insightsData[0].title}
                    </h2>
                    
                    <p className="text-white/60 text-lg sm:text-xl font-light leading-relaxed mb-8">
                      {insightsData[0].excerpt}
                    </p>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm tracking-widest uppercase">Read Full Report</span>
                      <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-neon-blue group-hover:border-neon-blue group-hover:text-black transition-all duration-300 transform group-hover:translate-x-2">
                         <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )}

            {/* Grid Layout for remaining articles */}
            <div className="mt-20">
               <div className="flex items-center justify-between mb-12 pb-6 border-b border-white/10">
                 <div>
                   <h3 className="font-mono text-sm tracking-widest text-neon-blue uppercase mb-2">Architecture Archives</h3>
                 </div>
               </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {insightsData.slice(1).map((insight, idx) => (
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
                      <div className="w-full aspect-video overflow-hidden relative border-b border-white/10">
                        <img 
                          src={`${insight.img}?fm=webp`} 
                          alt={insight.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="p-8 flex flex-col flex-grow relative z-20">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-1.5 h-1.5 rounded-full bg-neon-purple group-hover:bg-neon-blue transition-colors" />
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
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
