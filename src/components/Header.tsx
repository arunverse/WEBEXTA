import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Header() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Insights', path: '/insights' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isOpen ? 'bg-transparent' : 'glass'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="relative z-[1000] flex items-center">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                aria-label={`Go to ${link.name} page`}
                className={`text-sm font-mono tracking-widest uppercase transition-colors duration-300 ${
                  isActive ? 'text-neon-blue' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="h-0.5 w-full bg-neon-blue mt-1"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-[1000] md:hidden p-2 text-white/70 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 bg-black z-[999] md:hidden flex flex-col pt-32 px-6 overflow-hidden"
            >
              {/* Background Accents for depth */}
              <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-blue/10 blur-[120px] rounded-full pointer-events-none" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none" />

              <nav className="relative z-10 flex flex-col gap-6">
                {navLinks.map((link, idx) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Link
                        to={link.path}
                        aria-label={`Navigate to ${link.name}`}
                        className={`text-5xl font-display font-bold tracking-tighter uppercase transition-all duration-300 ${
                          isActive ? 'text-neon-blue' : 'text-white/40'
                        }`}
                      >
                        {link.name}
                        {isActive && <span className="ml-4 text-neon-blue inline-block animate-pulse">_</span>}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto pb-12 relative z-10">
                <div className="w-full h-px bg-white/10 mb-8" />
                <div className="flex flex-col gap-2">
                  <span className="text-white/20 font-mono text-[10px] tracking-[0.3em] uppercase block">Ebexta Interface v2.4</span>
                  <span className="text-neon-blue/40 font-mono text-[10px] tracking-[0.2em] uppercase block">Status: Encryption Active</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
