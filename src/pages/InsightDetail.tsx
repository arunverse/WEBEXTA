import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, Calendar, Tag, Clock, Share2, Linkedin, Facebook } from 'lucide-react';
import { useRef } from 'react';
import Footer from '../components/Footer';
import { insightsData } from '../data/insights';

export default function InsightDetail() {
  const { id } = useParams();
  const insight = insightsData.find(item => item.id === id);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (insight) {
      document.title = `${insight.title} | EBEXTA Insights`;
    }
  }, [insight]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const headerY = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  if (!insight) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Report Not Found</h1>
          <Link to="/insights" className="text-neon-blue hover:underline">Return to Insights</Link>
        </div>
      </div>
    );
  }

  // Calculate rough reading time (200 words per minute)
  const wordCount = insight.content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main ref={containerRef} className="bg-transparent min-h-screen pt-24 selection:bg-neon-blue/30 selection:text-white relative z-10 w-full overflow-hidden">
      
      {/* Absolute Header Image - Parallax */}
      <div className="absolute top-0 left-0 w-full h-[60vh] md:h-[70vh] z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-[#050505]/80 to-[#050505] z-10" />
        <motion.img 
          style={{ y: headerY, opacity: headerOpacity }}
          src={insight.img} 
          alt={insight.title}
          className="w-full h-full object-cover opacity-30 blur-[2px]"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-20 mb-32">
        
        {/* Back Link */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link 
            to="/insights" 
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-12 sm:mb-16 mt-8"
            data-cursor="hover"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-mono text-sm tracking-widest uppercase">Research Directory</span>
          </Link>
        </motion.div>

        {/* Hero Content */}
        <div className="mb-16 md:mb-24 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: "transform, opacity" }}
          >
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-mono text-neon-blue mb-8 uppercase tracking-widest">
              <span className="flex items-center gap-2 bg-neon-blue/10 px-4 py-2 rounded-full border border-neon-blue/20">
                <Tag className="w-4 h-4" />
                {insight.category}
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold tracking-tight leading-[1.05] mb-8 text-white text-balance">
              {insight.title}
            </h1>

            <p className="text-xl md:text-3xl text-white/70 font-light leading-relaxed max-w-4xl text-balance">
              {insight.excerpt}
            </p>
          </motion.div>
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* LEFT SIDEBAR: Meta */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 lg:col-start-1"
          >
            <div className="sticky top-32 glass p-6 md:p-8 rounded-3xl border border-white/5 flex flex-col gap-8 shadow-2xl">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block mb-2">Published</span>
                <span className="font-mono text-sm text-white/80 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-white/40" /> {insight.date}
                </span>
              </div>
              
              <div className="w-full h-px bg-white/5" />

              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block mb-2">Read Time</span>
                <span className="font-mono text-sm text-white/80 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-white/40" /> {readingTime} MIN READ
                </span>
              </div>

              <div className="w-full h-px bg-white/5" />

              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block mb-2">Research By</span>
                <span className="text-sm text-white/80 font-medium">Ebexta Core Engineering</span>
              </div>

              <div className="w-full h-px bg-white/5" />

              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 block mb-4">Share Report</span>
                <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-neon-blue/20 transition-all border border-white/5 hover:border-neon-blue/30" data-cursor="hover">
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-neon-blue/20 transition-all border border-white/5 hover:border-neon-blue/30" data-cursor="hover">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 lg:col-start-5"
          >
            <div className="glass bg-[#030303]/90 backdrop-blur-3xl p-6 sm:p-10 md:p-16 rounded-[2rem] md:rounded-[3rem] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
              <article className="prose prose-invert prose-lg md:prose-xl max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-a:text-neon-blue hover:prose-a:text-neon-purple prose-p:text-white/80 prose-p:leading-[1.8] prose-p:font-light prose-li:text-white/80 prose-li:leading-[1.8] prose-li:font-light prose-strong:text-white prose-strong:font-medium">
                {insight.content.split('\n\n').map((paragraph, index) => {
                  if (!paragraph.trim()) return null;
                  
                  // Make the first paragraph distinct (Lead paragraph)
                  if (index === 0) {
                    return (
                      <p key={index} className="text-xl md:text-2xl text-white/90 leading-relaxed font-normal mb-10 first-letter:float-left first-letter:text-5xl md:first-letter:text-7xl first-letter:font-bold first-letter:text-neon-blue first-letter:mr-3 first-letter:mt-2 first-letter:font-display">
                        {paragraph.trim()}
                      </p>
                    );
                  }

                  // Check if paragraph is a quote or heavily emphasized
                  if (paragraph.trim().startsWith('"') || paragraph.trim().startsWith('At Ebexta,')) {
                    return (
                      <blockquote key={index} className="border-l-2 border-neon-purple pl-6 md:pl-8 py-2 my-12 bg-gradient-to-r from-neon-purple/10 to-transparent rounded-r-2xl italic text-white/90 font-medium">
                        {paragraph.trim()}
                      </blockquote>
                    );
                  }

                  return <p key={index} className="mb-8">{paragraph.trim()}</p>;
                })}
              </article>
            </div>

            {/* Call to Action Next Steps */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mt-16 p-10 md:p-16 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 rounded-[2.5rem] border border-white/10 text-center flex flex-col items-center"
            >
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-4 tracking-tight">Implement This Architecture.</h3>
              <p className="text-white/60 mb-8 max-w-xl mx-auto text-lg">
                Ebexta designs and builds these exact governed AI execution layers on Google Cloud for enterprise teams.
              </p>
              <Link 
                to="/contact" 
                className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-bold tracking-widest text-sm uppercase hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300"
                data-cursor="hover"
              >
                <span>Start A Conversation</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
