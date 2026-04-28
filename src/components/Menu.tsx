import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const navItems = [
  { name: 'AI SYSTEMS', href: '/division/01' },
  { name: 'DIGITAL MARKETING', href: '/division/02' },
  { name: 'SOCIAL MEDIA', href: '/division/03' },
  { name: 'PRODUCT DEV', href: '/division/04' },
  { name: 'INFRASTRUCTURE', href: '/division/05' },
  { name: 'AUTOMATION', href: '/division/06' },
  { name: 'EDUCATION', href: '/division/07' },
  { name: 'PPC MARKETING', href: '/division/08' },
  { name: 'TRANSFORMATIVE SOCIAL MEDIA', href: '/division/09' },
  { name: 'SEARCH ENGINE OPTIMIZATION', href: '/division/10' },
  { name: 'ORGANIC MARKETING', href: '/division/11' },
  { name: 'EMAIL MARKETING', href: '/division/12' },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-8 right-8 z-50 p-4 rounded-full glass hover:bg-white/10 transition-colors"
        data-cursor="hover"
      >
        <MenuIcon className="w-6 h-6 text-white" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 4rem) 4rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 4rem) 4rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 4rem) 4rem)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-[#0A0A0A]/95 backdrop-blur-xl flex flex-col justify-center px-12 md:px-24 overflow-y-auto"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 p-4 rounded-full glass hover:bg-white/10 transition-colors"
              data-cursor="hover"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="flex flex-col md:flex-row justify-between w-full max-w-7xl mx-auto py-24">
              <nav className="flex flex-col gap-4 md:gap-6">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 50, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -50, rotateX: 90 }}
                    transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.215, 0.61, 0.355, 1] }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tighter text-white/70 hover:text-white transition-colors relative group w-fit block"
                      data-cursor="hover"
                    >
                      {item.name}
                      <span className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-500 group-hover:w-full" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="mt-16 md:mt-0 flex flex-col gap-8 text-white/50 font-mono text-sm"
              >
                <div>
                  <h4 className="text-white mb-2">CONTACT</h4>
                  <p>ebexta.com@gmail.com</p>
                  <p>+91 (800) 123-4567</p>
                </div>
                <div>
                  <h4 className="text-white mb-2">SOCIALS</h4>
                  <ul className="flex flex-col gap-1">
                    <li><a href="https://www.linkedin.com/in/webexta-tech/" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors">LinkedIn</a></li>
                    <li><a href="https://www.instagram.com/_ebexta/" target="_blank" rel="noopener noreferrer" className="hover:text-neon-blue transition-colors">Instagram</a></li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
