import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { usePrismStore } from '../store/usePrismStore';

const items = [
  { title: "RESTAURANT AI", desc: "Auto WhatsApp order system & demand prediction." },
  { title: "B2B SALES", desc: "Leads → AI qualification → CRM → follow-up." },
  { title: "E-COMMERCE", desc: "AI-powered ad optimization & funnel building." },
  { title: "CREATORS", desc: "Viral content frameworks & AI generation pipelines." },
  { title: "SAAS MVP", desc: "Startup tech build in 7 days." },
];

export default function Carousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const setHovered = usePrismStore((state) => state.setHovered);

  useEffect(() => {
    if (!trackRef.current) return;
    
    const track = trackRef.current;
    const cards = Array.from(track.children);
    
    // Clone cards for infinite loop
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      track.appendChild(clone);
    });

    // Animate
    const totalWidth = track.scrollWidth / 2;
    
    gsap.to(track, {
      x: -totalWidth,
      duration: 20,
      ease: "none",
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % totalWidth)
      }
    });

    // Pause on hover
    const handleMouseEnter = () => {
      gsap.globalTimeline.pause();
      setHovered(true);
    };
    const handleMouseLeave = () => {
      gsap.globalTimeline.play();
      setHovered(false);
    };

    track.addEventListener('mouseenter', handleMouseEnter);
    track.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      track.removeEventListener('mouseenter', handleMouseEnter);
      track.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(track);
    };
  }, []);

  return (
    <section className="py-20 overflow-hidden bg-transparent border-y border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tighter">
          SYSTEMS IN <span className="text-gradient">MOTION</span>
        </h2>
      </div>

      <div ref={containerRef} className="relative w-full overflow-hidden cursor-none" data-cursor="hover">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
        
        <div ref={trackRef} className="flex gap-6 w-max px-6" style={{ willChange: "transform" }}>
          {items.map((item, i) => (
            <div 
              key={i} 
              className="w-[400px] h-[250px] glass rounded-3xl p-8 flex flex-col justify-between group hover:bg-white/10 transition-colors duration-500 shrink-0"
            >
              <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue font-mono text-sm">
                0{i + 1}
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-neon-blue transition-colors">{item.title}</h3>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
