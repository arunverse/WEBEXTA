import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, CheckCircle2 } from 'lucide-react';
import { divisionsData } from '../data/divisions';
import CustomVisualizer from '../components/CustomVisualizer';
import DistortedImage from '../components/DistortedImage';

import { usePrismStore } from '../store/usePrismStore';

export default function DivisionDetail() {
  const { id } = useParams();
  const division = id ? divisionsData[id] : null;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const setHovered = usePrismStore((state) => state.setHovered);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    company: '',
    website: '',
    revenue: '',
    bottleneck: ''
  });

  if (!division) {
    return <div className="min-h-screen flex items-center justify-center text-white">Division not found.</div>;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate formats: dd-mm-yy and hh-mm-ss
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

    // Call the contact API
    try {
      const submissionData = {
        ...formData,
        message: `[DIVISION ${id} INQUIRY] Bottleneck: ${formData.bottleneck}`,
        companyName: formData.company,
        role: `Service Prospect (${division?.title})`,
        domain: formData.website || 'N/A',
        date: dateStr,
        time: timeStr,
        timestamp: now.toISOString()
      };

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData)
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        console.error('Submission failed');
        alert('System Error: Transmission failed. Please try again or use the main contact form.');
      }
    } catch (err) {
      console.error('Error submitting service form:', err);
      alert('Network Error: Check your connection.');
    }
  };

  return (
    <div className="pt-32 min-h-screen bg-transparent relative z-10 overflow-x-hidden">
      {/* Cinematic Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-[-10%] w-[50%] h-[50%] bg-neon-blue/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-[-10%] w-[50%] h-[50%] bg-neon-purple/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 pb-32 relative z-10">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-8"
          data-cursor="hover"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-mono text-base tracking-widest">BACK TO HOME</span>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/5 pb-10"
        >
          <div className="flex-1">
            <span className="text-neon-blue font-mono text-base md:text-xl tracking-[0.3em] uppercase mb-4 block animate-glow">
              DIVISION {id} // {division.subtitle}
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter leading-[0.85] uppercase">
              {division.title.split(' ').map((word: string, i: number) => (
                <span key={i} className={i % 2 === 1 ? "text-transparent stroke-text" : "text-white"}>
                  {word}{' '}
                </span>
              ))}
            </h1>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="md:w-1/3 text-white/40 font-mono text-sm leading-relaxed text-left md:text-right hidden md:block"
          >
            ESTABLISHING CORE OPERATING LAYER<br />
            SYSTEM_ID: EBEXTA_DIV_{id}<br />
            STATUS: ACTIVE/OPTIMIZED
          </motion.div>
        </motion.div>

        {/* Unified Flowchart Visualizer with Distorted Background */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform, opacity" }}
          className="mb-32 w-full"
        >
          <DistortedImage 
            src={`https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2832&auto=format&fit=crop`} 
            alt="Abstract futuristic background" 
            className="w-full rounded-[2rem]"
          >
            <CustomVisualizer division={division} />
          </DistortedImage>
        </motion.div>

        {/* Why Choose Us */}
        {division.whyChooseUs && (
          <section className="mb-40 relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-neon-blue/5 blur-[120px] -z-10" />
            <div className="flex flex-col md:flex-row items-center gap-4 mb-20">
              <h2 className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tighter">Why Choose Us</h2>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-white/20 to-transparent hidden md:block" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {division.whyChooseUs.map((item: any, i: number) => (
                <div 
                  key={i} 
                  className="group relative bg-[#0D0D0D]/50 backdrop-blur-3xl border border-white/5 hover:border-neon-blue/30 p-12 rounded-[2.5rem] transition-all duration-700 h-full flex flex-col"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
                  <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-neon-blue/10 group-hover:border-neon-blue/30 transition-all duration-500">
                    <span className="text-neon-blue font-mono text-2xl font-bold tracking-tighter italic">0{i + 1}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold mb-6 tracking-tight group-hover:text-neon-blue transition-colors">{item.title}</h3>
                  <p className="text-lg text-white/50 leading-relaxed font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Core Capabilities */}
        {division.features && (
          <section className="mb-40 relative">
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-purple/5 blur-[120px] -z-10" />
            <div className="flex flex-col md:flex-row items-center gap-4 mb-20">
              <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-white/20 hidden md:block" />
              <h2 className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tighter text-right">Core Capabilities</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {division.features.map((item: any, i: number) => (
                <div 
                  key={i} 
                  className="group relative bg-[#0D0D0D]/40 backdrop-blur-2xl border border-white/5 hover:border-neon-purple/30 p-12 rounded-[3rem] transition-all duration-700 flex flex-col md:flex-row gap-10 items-start overflow-hidden"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/[0.03] to-transparent pointer-events-none" />
                  <div className="w-20 h-20 shrink-0 rounded-3xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center shadow-[0_0_30px_rgba(155,92,255,0.15)] group-hover:scale-110 group-hover:bg-neon-purple/20 transition-all duration-500">
                    <div className="w-4 h-4 bg-neon-purple rounded-full animate-pulse shadow-[0_0_15px_rgba(155,92,255,1)]" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-display font-bold mb-6 tracking-tight group-hover:text-neon-purple transition-colors">{item.title}</h3>
                    <p className="text-xl text-white/50 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Expected Outcomes */}
        {division.outcomes && (
          <section className="mb-40">
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-8xl font-display font-bold uppercase tracking-tighter mb-4">The Impact</h2>
              <p className="text-neon-blue font-mono text-sm tracking-[0.4em] uppercase">Quantifiable Results & Evolution</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {division.outcomes.map((outcome: string, i: number) => (
                <div 
                  key={i} 
                  className="group relative bg-white/[0.02] border border-white/5 hover:border-white/10 p-10 rounded-[2.5rem] transition-all duration-500 flex items-start gap-8"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="w-12 h-12 rounded-full bg-neon-blue/10 flex items-center justify-center shrink-0 group-hover:bg-neon-blue group-hover:text-black transition-all duration-500">
                    <CheckCircle2 className="w-6 h-6 transition-transform group-hover:scale-110" />
                  </div>
                  <p className="text-xl md:text-2xl font-light text-white/70 group-hover:text-white transition-colors leading-[1.4]">{outcome}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Implementation Process */}
        {division.process && (
          <section className="mb-40">
            <div className="flex flex-col items-center mb-24">
              <h2 className="text-4xl md:text-8xl font-display font-bold uppercase tracking-tighter mb-4 text-center">The Journey</h2>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-neon-blue" />
                <p className="text-white/40 font-mono text-sm tracking-[0.2em] uppercase">From discovery to infinite scale</p>
                <div className="w-12 h-[1px] bg-neon-blue" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {division.process.map((step: any, idx: number) => (
                <div 
                  key={idx} 
                  className="group relative bg-[#0A0A0A] border border-white/5 hover:border-neon-blue/50 p-12 rounded-[2.5rem] transition-all duration-700 overflow-hidden"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple opacity-30 group-hover:opacity-100 transition-opacity" />
                  <div className="text-8xl font-display font-bold text-white/[0.03] absolute -top-4 -right-2 group-hover:text-white/[0.07] transition-colors">{step.step}</div>
                  <div className="relative z-10 pt-4">
                    <h3 className="text-2xl font-display font-bold mb-6 tracking-tight group-hover:text-neon-blue transition-colors uppercase">{step.title}</h3>
                    <p className="text-lg text-white/40 leading-relaxed font-light group-hover:text-white/60 transition-colors">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: "transform, opacity" }}
          className="p-16 glass rounded-[3rem] text-center border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-neon-purple/10 blur-[100px] pointer-events-none" />
          <h3 className="text-4xl md:text-6xl font-display font-bold mb-10 relative z-10">Ready to dominate your sector?</h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="relative z-10 px-12 py-6 rounded-full bg-white text-black text-xl font-bold tracking-wide hover:-translate-y-2 hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-all duration-300"
            data-cursor="hover"
          >
            INITIATE {division.title}
          </button>
        </motion.div>
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-3xl glass p-10 rounded-3xl border border-white/10 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => { setIsModalOpen(false); setIsSubmitted(false); }}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {isSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 rounded-full bg-neon-blue/20 flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-10 h-10 text-neon-blue" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">Request Sent</h3>
                  <p className="text-lg text-white/60">Thank you. You will be contacted shortly by our team.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-display font-bold mb-3">Initiate Contact</h3>
                  <p className="text-white/50 text-base mb-10">Enter your details and our team will reach out shortly.</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-mono text-white/50 mb-3">FULL NAME *</label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-mono text-white/50 mb-3">EMAIL ADDRESS *</label>
                        <input
                          required
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-mono text-white/50 mb-3">PHONE NUMBER</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-mono text-white/50 mb-3">COMPANY NAME</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({...formData, company: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors"
                          placeholder="Acme Corp"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-mono text-white/50 mb-3">WEBSITE URL</label>
                        <input
                          type="url"
                          value={formData.website}
                          onChange={(e) => setFormData({...formData, website: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors"
                          placeholder="https://example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-mono text-white/50 mb-3">CURRENT REVENUE</label>
                        <select
                          value={formData.revenue}
                          onChange={(e) => setFormData({...formData, revenue: e.target.value})}
                          className="w-full bg-[#111] border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors appearance-none"
                        >
                          <option value="" disabled>Select an option</option>
                          <option value="pre-revenue">Pre-revenue</option>
                          <option value="<10k">&lt; $10k / month</option>
                          <option value="10k-50k">$10k - $50k / month</option>
                          <option value="50k-100k">$50k - $100k / month</option>
                          <option value="100k+">$100k+ / month</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-mono text-white/50 mb-3">WHAT IS YOUR BIGGEST BOTTLENECK? *</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.bottleneck}
                        onChange={(e) => setFormData({...formData, bottleneck: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-lg text-white focus:outline-none focus:border-neon-blue transition-colors resize-none"
                        placeholder="Describe what is holding your business back right now..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-5 mt-6 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-lg font-bold tracking-wide hover:opacity-90 transition-opacity"
                    >
                      SUBMIT APPLICATION
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
