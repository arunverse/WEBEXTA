import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Quote } from 'lucide-react';
import { usePrismStore } from '../store/usePrismStore';

const testimonials = [
  {
    quote: "EBEXTA didn't just build us a website. They engineered an entire lead qualification system that reduced our sales cycle by 40%.",
    author: "SARAH JENKINS",
    role: "CEO, TechFlow"
  },
  {
    quote: "Their approach to social media is entirely different. We stopped posting random content and started engineering attention. Our inbound leads 10x'd.",
    author: "MARCUS CHEN",
    role: "Founder, Elevate SaaS"
  },
  {
    quote: "The automation workflows they implemented saved our HR and Operations teams over 60 hours a week. Pure ROI from day one.",
    author: "ELENA RODRIGUEZ",
    role: "COO, Nexus Logistics"
  }
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setHovered = usePrismStore((state) => state.setHovered);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="py-20 relative w-full bg-transparent overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">
            PROVEN <span className="text-gradient">RESULTS</span>
          </h2>
        </motion.div>

        <motion.div style={{ y, willChange: "transform" }} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div 
              key={i}
              className="glass p-10 rounded-3xl relative group hover:bg-white/10 transition-colors duration-500 cursor-none"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              data-cursor="hover"
            >
              <Quote className="w-10 h-10 text-neon-purple/30 mb-6 group-hover:text-neon-purple transition-colors" />
              <blockquote className="text-lg text-white/80 font-light leading-relaxed mb-8">
                "{t.quote}"
              </blockquote>
              <div>
                <h4 className="font-bold font-display tracking-tight">{t.author}</h4>
                <cite className="text-neon-blue text-sm font-mono mt-1 not-italic">{t.role}</cite>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
