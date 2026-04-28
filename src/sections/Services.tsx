import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';
import { Bot, LineChart, Share2, Code2, Settings, Zap, GraduationCap, Target, Search, Users, PenTool } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { usePrismStore } from '../store/usePrismStore';

const services = [
  {
    id: "01",
    title: "AI SYSTEMS",
    subtitle: "YOUR BACKBONE",
    icon: <Bot className="w-6 h-6" />,
    desc: "AI automation workflows, custom chatbots, predictive analytics, and CRM integration.",
    example: "Leads → AI qualification → CRM → follow-up automation."
  },
  {
    id: "02",
    title: "DIGITAL MARKETING",
    subtitle: "DATA-DRIVEN",
    icon: <LineChart className="w-6 h-6" />,
    desc: "AI-powered ad optimization, funnel building, and conversion rate optimization.",
    example: "Instagram → WhatsApp → Conversion."
  },
  {
    id: "03",
    title: "SOCIAL MEDIA ENGINE",
    subtitle: "ENGINEER ATTENTION",
    icon: <Share2 className="w-6 h-6" />,
    desc: "Content strategy based on psychology + AI trends. Viral content frameworks.",
    example: "We don't post content. We engineer attention."
  },
  {
    id: "04",
    title: "PRODUCT DEV",
    subtitle: "YOUR ADVANTAGE",
    icon: <Code2 className="w-6 h-6" />,
    desc: "MVP app development, SaaS product development, and AI-first apps.",
    example: "Not an agency → a product company."
  },
  {
    id: "05",
    title: "INFRASTRUCTURE",
    subtitle: "BUSINESS SETUP",
    icon: <Settings className="w-6 h-6" />,
    desc: "Website + funnel setup, payment systems, CRM setup, and AI SEO.",
    example: "Fixing digitally broken businesses."
  },
  {
    id: "06",
    title: "AUTOMATION",
    subtitle: "OPERATIONS",
    icon: <Zap className="w-6 h-6" />,
    desc: "Workflow automation, HR automation, sales automation.",
    example: "We reduce your workload by 60%."
  },
  {
    id: "07",
    title: "EDUCATION",
    subtitle: "EBEXTA ACADEMY",
    icon: <GraduationCap className="w-6 h-6" />,
    desc: "AI workshops, business automation training, 'Build startup in 7 days'.",
    example: "Building authority, leads, and brand."
  },
  {
    id: "08",
    title: "PPC MARKETING",
    subtitle: "RESULT DRIVEN",
    icon: <Target className="w-6 h-6" />,
    desc: "Crafted & customized PPC Marketing services. Profitable keyword selection and compelling ad copies.",
    example: "Low CPC, Better Visibility, More ROAS."
  },
  {
    id: "09",
    title: "TRANSFORMATIVE SOCIAL MEDIA",
    subtitle: "BRAND EVOLUTION",
    icon: <Share2 className="w-6 h-6" />,
    desc: "Data-driven social media strategies that transform your brand presence and engage your target audience.",
    example: "Turn followers into loyal brand advocates."
  },
  {
    id: "10",
    title: "SEARCH ENGINE OPTIMIZATION",
    subtitle: "ROI BACKED SEO",
    icon: <Search className="w-6 h-6" />,
    desc: "Data-driven & result-oriented SEO services. Deep website audits and continuous optimization.",
    example: "10x your organic sales & traffic."
  },
  {
    id: "11",
    title: "ORGANIC MARKETING",
    subtitle: "SUSTAINABLE GROWTH",
    icon: <Users className="w-6 h-6" />,
    desc: "Build long-term brand authority through high-value content, community building, and organic reach.",
    example: "Consistent, compounding organic traffic."
  },
  {
    id: "12",
    title: "EMAIL MARKETING",
    subtitle: "CONVERSION FOCUSED",
    icon: <PenTool className="w-6 h-6" />,
    desc: "Automated email sequences, newsletter management, and targeted campaigns that drive revenue.",
    example: "Turn your subscriber list into a revenue engine."
  }
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section id="services" ref={containerRef} className="py-24 relative w-full bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-4">
            CORE <span className="text-gradient">CAPABILITIES</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl font-light">
            Comprehensive systems designed to scale modern businesses through artificial intelligence, automation, and engineered attention.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: any, index: number }) {
  const setHovered = usePrismStore((state) => state.setHovered);
  const setClicked = usePrismStore((state) => state.setClicked);
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setClicked(true);
    
    // Wait for animation before navigating
    setTimeout(() => {
      setClicked(false);
      setHovered(false);
      navigate(`/division/${service.id}`);
    }, 1000);
  };

  return (
    <a 
      href={`/division/${service.id}`}
      aria-label={`View details for ${service.title}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block h-full"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
        className="group relative bg-white/[0.03] backdrop-blur-2xl border border-white/10 hover:bg-white/[0.07] hover:border-white/20 hover:shadow-[0_0_40px_rgba(91,140,255,0.15)] p-8 rounded-[2rem] overflow-hidden cursor-none h-full flex flex-col transition-all duration-500"
        data-cursor="hover"
      >
        {/* Hover Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex justify-between items-start mb-12">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:text-neon-blue transition-colors duration-300">
              {service.icon}
            </div>
            <span className="font-mono text-sm text-white/30">{service.id}</span>
          </div>

          <div className="mb-4">
            <span className="text-xs font-mono text-neon-blue tracking-widest uppercase mb-2 block">
              {service.subtitle}
            </span>
            <h3 className="text-2xl font-bold font-display tracking-tight">{service.title}</h3>
          </div>

          <p className="text-white/60 text-sm leading-relaxed mb-6 flex-grow">
            {service.desc}
          </p>

          <div className="pt-6 border-t border-white/10 mt-auto">
            <p className="text-xs font-mono text-white/40">
              <span className="text-neon-purple mr-2">👉</span>
              {service.example}
            </p>
          </div>
        </div>
      </motion.div>
    </a>
  );
}
