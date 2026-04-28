import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrismStore } from '../store/usePrismStore';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: "01", title: "DISCOVERY", desc: "We analyze your current bottlenecks, broken funnels, and manual workflows." },
  { num: "02", title: "ARCHITECTURE", desc: "We design a custom AI system tailored to your specific growth goals." },
  { num: "03", title: "DEPLOYMENT", desc: "We build, integrate, and launch the system into your business infrastructure." },
  { num: "04", title: "SCALE", desc: "We monitor data, optimize performance, and engineer attention for massive growth." },
  { num: "05", title: "OPTIMIZATION", desc: "Continuous AI training, A/B testing, and workflow refinement to maximize efficiency." },
  { num: "06", title: "EXPANSION", desc: "Scaling the infrastructure to new markets, channels, and product lines." }
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const setHovered = usePrismStore((state) => state.setHovered);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      }
    });

    tl.to(lineRef.current, {
      height: "100%",
      ease: "none"
    });

    stepsRef.current.forEach((step, i) => {
      if (!step) return;
      
      gsap.fromTo(step, 
        { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            end: "top 50%",
            scrub: 1
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="py-20 relative w-full bg-transparent">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-6">
            THE <span className="text-gradient">ENGINEERING</span> PROCESS
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            We don't just build websites. We engineer end-to-end systems that transform how your business operates.
          </p>
        </div>

        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 hidden md:block" />
          <div 
            ref={lineRef} 
            className="absolute left-1/2 top-0 w-[2px] bg-gradient-to-b from-neon-blue to-neon-purple -translate-x-1/2 hidden md:block" 
            style={{ height: "0%" }}
          />

          <div className="flex flex-col gap-10 md:gap-16">
            {steps.map((step, i) => (
              <div 
                key={i} 
                ref={el => { stepsRef.current[i] = el; }}
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className={`flex-1 w-full ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`} style={{ willChange: "transform, opacity" }}>
                  <div 
                    className="glass p-8 rounded-3xl inline-block w-full md:w-auto relative group hover:border-neon-blue/30 transition-colors"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                    <span className="text-neon-blue font-mono text-sm tracking-widest mb-2 block">PHASE {step.num}</span>
                    <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
                    <p className="text-white/60 text-sm max-w-sm">{step.desc}</p>
                  </div>
                </div>
                
                <div className="w-12 h-12 rounded-full bg-[#0A0A0A] border-2 border-neon-blue flex items-center justify-center z-10 shrink-0 hidden md:flex shadow-[0_0_20px_rgba(91,140,255,0.3)]">
                  <div className="w-3 h-3 rounded-full bg-neon-blue" />
                </div>
                
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
