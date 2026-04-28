import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Footer from '../components/Footer';
import { usePrismStore } from '../store/usePrismStore';

const KRIPTOCAR_IMAGES = [
  "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2940&auto=format&fit=crop", // Showroom/Tesla vibe
  "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2938&auto=format&fit=crop", // Accessories/Interior
  "https://images.unsplash.com/photo-1551522435-a13afa10f103?q=80&w=2940&auto=format&fit=crop", // Customization/Dashboard
];

const LUMINA_IMAGES = [
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2825&auto=format&fit=crop", // Luxury Hotel
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2947&auto=format&fit=crop", // Cafe/Interior
  "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=2884&auto=format&fit=crop", // Chef
];

const TRADING_BOT_IMAGES = [
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2940&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1641330531562-3be6e11b16c7?q=80&w=2832&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2940&auto=format&fit=crop",
];

const AUREUM_IMAGES = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2874&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bfc1748b565?q=80&w=2938&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2940&auto=format&fit=crop",
];

const LGPSM_IMAGES = [
  "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2940&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2940&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2940&auto=format&fit=crop",
];

interface ProductShowcaseProps {
  title: string;
  description: string;
  extendedDescription: string;
  techStack: string;
  industry: string;
  images: string[];
  reverse?: boolean;
  status?: string;
}

function ProductShowcase({ 
  title, 
  description, 
  extendedDescription, 
  techStack, 
  industry, 
  images, 
  reverse = false,
  status = "LIVE PLATFORM"
}: ProductShowcaseProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const setHovered = usePrismStore((state) => state.setHovered);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div 
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Slider */}
      <motion.div 
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
        className={`relative w-full aspect-[4/3] rounded-3xl overflow-hidden glass group ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={images[currentImage]}
            alt={`${title} Preview ${currentImage + 1}`}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={800}
            height={600}
          />
        </AnimatePresence>
        
        {/* Slider Controls */}
        <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button onClick={prevImage} className="p-3 rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-black/80 transition-colors" data-cursor="hover">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={nextImage} className="p-3 rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-black/80 transition-colors" data-cursor="hover">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_: any, idx: number) => (
            <button 
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentImage ? 'bg-neon-blue w-6' : 'bg-white/50 hover:bg-white'}`}
              data-cursor="hover"
            />
          ))}
        </div>
      </motion.div>

      {/* Overview */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -50 : 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "transform, opacity" }}
        className={reverse ? 'lg:order-1' : 'lg:order-2'}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-mono tracking-widest mb-6">
          <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
          {status}
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">{title}</h2>
        <p className="text-lg text-white/60 leading-relaxed mb-4">
          {description}
        </p>
        <p className="text-md text-white/40 leading-relaxed mb-8">
          {extendedDescription}
        </p>
        
        <div className="grid grid-cols-2 gap-6 mb-10">
          <div className="glass p-6 rounded-2xl border border-white/5">
            <h4 className="text-neon-purple font-mono text-xs tracking-widest mb-2">TECH STACK</h4>
            <p className="font-medium">{techStack}</p>
          </div>
          <div className="glass p-6 rounded-2xl border border-white/5">
            <h4 className="text-neon-purple font-mono text-xs tracking-widest mb-2">INDUSTRY</h4>
            <p className="font-medium">{industry}</p>
          </div>
        </div>


      </motion.div>
    </div>
  );
}

export default function Products() {
  useEffect(() => {
    document.title = "EBEXTA Products | AI Powered Platforms & SaaS Solutions";
  }, []);
  return (
    <main className="bg-transparent min-h-screen pt-32 selection:bg-neon-blue/30 selection:text-white relative z-10">
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
            OUR <span className="text-gradient">PRODUCTS</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl font-light">
            Proprietary platforms and SaaS solutions engineered by EBEXTA.
          </p>
        </motion.div>

        <ProductShowcase 
          title="KriptoCar.in"
          description="KriptoCar is a revolutionary automotive marketplace that bridges the gap between premium vehicles and modern digital finance."
          extendedDescription="Engineered by EBEXTA, this platform offers a seamless, high-performance interface for browsing, purchasing, and trading luxury vehicles with advanced integration capabilities."
          techStack="React, Node.js, WebGL"
          industry="Automotive / FinTech"
          images={KRIPTOCAR_IMAGES}
        />

        <ProductShowcase 
          title="Lumina"
          description="A premium, high-fidelity digital platform designed to showcase a dual-purpose luxury brand: a state-of-the-art Hotel and a signature Café."
          extendedDescription="Built with a 'Cinematic First' approach. We bridged the complexity gap by architecting a 60FPS Three.js interactive hero, integrated butter-smooth Lenis scrolling, and added high-end polish like magnetic hovers and grayscale-to-color transitions."
          techStack="Next.js, Three.js, GSAP"
          industry="Hospitality / Luxury"
          images={LUMINA_IMAGES}
          reverse={true}
          status="PREMIUM SHOWCASE"
        />

        <ProductShowcase 
          title="Nexus Trading Bot"
          description="An advanced, high-frequency algorithmic trading bot designed for the modern crypto ecosystem."
          extendedDescription="Leveraging real-time market data and machine learning models, Nexus executes trades with sub-millisecond latency. It features a comprehensive dashboard for tracking PnL, adjusting risk parameters, and backtesting strategies against historical data."
          techStack="Python, Node.js, WebSockets"
          industry="FinTech / Crypto"
          images={TRADING_BOT_IMAGES}
          status="LIVE PLATFORM"
        />

        <ProductShowcase 
          title="AUREUM"
          description="An immersive 'Digital Salon' experience platform designed for high-end hospitality brands."
          extendedDescription="Built as a productized digital experience that combines 3D environments, magnetic interactions, and conversion-focused concierge flows. The vibe is 'Cinematic, Minimal, and Premium.' Every interaction is tuned to feel weighted and deliberate. The Booking Flow acts like a concierge conversation, and the Hero 3D Scene uses React Three Fiber and GSAP for performance-optimized visuals."
          techStack="React Three Fiber, GSAP, Lenis"
          industry="Hospitality / Beauty"
          images={AUREUM_IMAGES}
          reverse={true}
          status="PRODUCTIZED SERVICE"
        />

        <ProductShowcase 
          title="LGPSM"
          description="A premium, production-ready AI Automation Agency platform."
          extendedDescription="Built to function as a 'productized service' site—meaning it is designed for high conversion, professional credibility, and easy scalability. As a senior developer, I have structured the code so that all key information is localized in specific, easy-to-edit components, making it simple to swap out placeholders for your actual business data."
          techStack="React, Tailwind, Node.js"
          industry="AI / Agency"
          images={LGPSM_IMAGES}
          status="PRODUCTIZED SERVICE"
        />

      </div>
      <Footer />
    </main>
  );
}
