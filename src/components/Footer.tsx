import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/5 bg-transparent relative z-10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 items-start mb-20 text-center md:text-left">
        <div>
          <Link to="/" className="flex items-center justify-center md:justify-start mb-6">
            <Logo />
          </Link>
          <p className="text-white/40 font-mono text-xs tracking-widest uppercase leading-relaxed">
            Autonomous Systems Engine<br />
            © {new Date().getFullYear()} EBEXTA SYSTEMS.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <span className="text-white/20 font-mono text-[10px] tracking-[0.4em] uppercase mb-2">Connect</span>
          <div className="flex justify-center md:justify-start gap-8 text-sm font-mono text-white/50">
            <a href="https://www.linkedin.com/in/webexta-tech/" target="_blank" rel="noopener noreferrer" aria-label="Visit EBEXTA on LinkedIn" className="hover:text-neon-blue transition-colors" data-cursor="hover">LINKEDIN</a>
            <a href="https://www.instagram.com/_ebexta/" target="_blank" rel="noopener noreferrer" aria-label="Visit EBEXTA on Instagram" className="hover:text-neon-blue transition-colors" data-cursor="hover">INSTAGRAM</a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-white/20 font-mono text-[10px] tracking-[0.4em] uppercase mb-2">Terminal</span>
          <div className="text-[10px] font-mono text-white/30 space-y-1">
            <p>LOCATION: Bengaluru</p>
            <p>EMAIL: ebexta.com@gmail.com</p>
            <p>INSTAGRAM: @_ebexta</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
