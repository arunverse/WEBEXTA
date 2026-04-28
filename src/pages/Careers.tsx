import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { usePrismStore } from '../store/usePrismStore';

const roles = [
  {
    id: "marketing-01",
    title: "AI Marketing Strategist",
    type: "Full-time",
    location: "Remote / Global",
    department: "Marketing",
    desc: "Design and implement cutting-edge marketing strategies heavily leveraging generative AI and predictive modeling to dominate digital sectors.",
  },
  {
    id: "marketing-02",
    title: "Growth Hacker",
    type: "Full-time",
    location: "Remote / Global",
    department: "Marketing",
    desc: "Obsess over conversion rates, funnel optimization, and hyper-growth mechanisms. If you can't stop A/B testing, this is for you.",
  },
  {
    id: "marketing-03",
    title: "Performance Marketing Lead",
    type: "Full-time",
    location: "Remote / Global",
    department: "Marketing",
    desc: "Manage high-budget PPC and paid social campaigns. Must live and breathe ROAS, CPA, and attribution models.",
  },
  {
    id: "marketing-04",
    title: "Social Media Engineer",
    type: "Full-time",
    location: "Remote / Global",
    department: "Marketing",
    desc: "You don't just post content; you engineer attention. Masters of algorithmic reach and viral content frameworks.",
  }
];

export default function Careers() {
  useEffect(() => {
    document.title = "Careers at EBEXTA | Join the AI Revolution";
  }, []);
  const setHovered = usePrismStore((state) => state.setHovered);

  return (
    <main className="bg-transparent min-h-screen pt-32 selection:bg-neon-blue/30 selection:text-white relative z-10">
      <div className="max-w-7xl mx-auto px-6 mb-24">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform, opacity" }}
          className="mb-24 text-center"
        >
          <span className="text-neon-blue font-mono text-sm tracking-widest uppercase mb-6 block">JOIN EBEXTA</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-8 leading-tight">
            BUILD THE <span className="text-gradient">FUTURE</span> <br />
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-light leading-relaxed mb-4">
            We are looking for elite talent to engineer attention and scale artificial intelligence systems.
          </p>
        </motion.div>

        {/* Roles List */}
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-12 border-b border-white/10 pb-6">
            <Briefcase className="w-6 h-6 text-neon-blue" />
            <h2 className="text-2xl md:text-3xl font-display font-bold">Marketing Positions</h2>
            <span className="ml-auto bg-neon-purple/20 text-neon-purple text-xs font-mono px-3 py-1 rounded-full border border-neon-purple/30">
              {roles.length} OPEN
            </span>
          </div>

          <div className="flex flex-col gap-6">
            {roles.map((role, idx) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Link 
                  to={`/apply?role=${encodeURIComponent(role.title)}`}
                  className="group block relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:bg-white/[0.07] hover:border-white/20 hover:shadow-[0_0_40px_rgba(91,140,255,0.15)] p-8 md:p-10 rounded-[2rem] overflow-hidden transition-all duration-500"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  {/* Hover Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-neon-blue font-mono text-[10px] tracking-widest uppercase border border-neon-blue/30 px-3 py-1 rounded-full">
                          {role.department}
                        </span>
                        <span className="text-white/40 font-mono text-[10px] tracking-widest uppercase border border-white/10 px-3 py-1 rounded-full">
                          {role.type}
                        </span>
                        <span className="text-white/40 font-mono text-[10px] tracking-widest uppercase border border-white/10 px-3 py-1 rounded-full">
                          {role.location}
                        </span>
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-display font-bold mb-4 group-hover:text-white text-white/90 transition-colors">
                        {role.title}
                      </h3>
                      
                      <p className="text-white/50 text-base leading-relaxed max-w-3xl">
                        {role.desc}
                      </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-4">
                      <span className="font-mono text-sm tracking-widest uppercase text-white/40 group-hover:text-white transition-colors hidden md:block">Apply Now</span>
                      <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 transform group-hover:translate-x-2">
                         <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
      <Footer />
    </main>
  );
}
