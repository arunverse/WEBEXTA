import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Footer from '../components/Footer';

export default function Contact() {
  useEffect(() => {
    document.title = "Contact EBEXTA | Initiate Your AI Transformation";
  }, []);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    companyName: '',
    domain: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [debugError, setDebugError] = useState<string | null>(null);
  const [archivedMessages, setArchivedMessages] = useState<any[]>([]);
  const [systemStatus, setSystemStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setDebugError(null);
    setSystemStatus('INITIATING HANDSHAKE...');
    
    // Generate the exact formats requested: dd-mm-yy and hh-mm-ss
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

    const submissionData = { 
      ...formData, 
      date: dateStr,
      time: timeStr,
      timestamp: now.toISOString() 
    };
    
    try {
      setSystemStatus('ENCRYPTING PAYLOAD...');
      await new Promise(resolve => setTimeout(resolve, 600)); // Cinematic delay
      
      setSystemStatus('CONNECTING TO ARCHIVE INTERFACE...');
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submissionData)
      });

      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        throw new Error(`Invalid response content: ${text.substring(0, 50)}...`);
      }

      if (response.ok) {
        setSystemStatus('TRANSMISSION SUCCESSFUL');
        setIsSubmitting(false);
        setIsSuccess(true);
        setArchivedMessages(prev => [submissionData, ...prev]);
        setFormData({ name: '', email: '', role: '', companyName: '', domain: '', message: '' });
        setTimeout(() => {
          setIsSuccess(false);
          setSystemStatus(null);
        }, 5000);
      } else {
        setIsSubmitting(false);
        setSystemStatus('TRANSMISSION REJECTED');
        setDebugError(data.error || 'The system rejected the transmission.');
      }

    } catch (error: any) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
      setDebugError(error.message || 'Network Timeout: Check your connection.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className="bg-transparent min-h-screen pt-32 selection:bg-neon-blue/30 selection:text-white relative z-10">
      <div className="max-w-4xl mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6">
            INITIATE <span className="text-gradient">SYSTEM</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light">
            Ready to scale? Provide your details below and our engineering team will architect your custom growth ecosystem.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass p-8 md:p-12 rounded-3xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-purple/10 blur-[100px] rounded-full pointer-events-none" />
          
          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-mono text-neon-blue tracking-widest uppercase">Full Name</label>
                <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Full Name" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-mono text-neon-blue tracking-widest uppercase">Email Address</label>
                <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Email Address" />
              </div>
              <div className="space-y-2">
                <label htmlFor="role" className="text-xs font-mono text-neon-blue tracking-widest uppercase">Role / Profession</label>
                <input required type="text" id="role" name="role" value={formData.role} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Role / Profession" />
              </div>
              <div className="space-y-2">
                <label htmlFor="companyName" className="text-xs font-mono text-neon-blue tracking-widest uppercase">Company Name</label>
                <input required type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Company Name" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label htmlFor="domain" className="text-xs font-mono text-neon-blue tracking-widest uppercase">Domain / Industry</label>
                <input required type="text" id="domain" name="domain" value={formData.domain} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Domain / Industry" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label htmlFor="message" className="text-xs font-mono text-neon-blue tracking-widest uppercase">Message / Current Bottlenecks</label>
                <textarea required id="message" name="message" value={formData.message} onChange={handleChange} rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors resize-none" placeholder="Message" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-white text-black font-bold tracking-wide hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
            >
              {isSubmitting ? systemStatus : isSuccess ? 'SYSTEM INITIATED ✓' : 'SEND MESSAGE'}
            </button>

            {debugError && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono text-center"
              >
                SYSTEM ERROR: {debugError.toUpperCase()}
              </motion.div>
            )}
          </form>
        </motion.div>

        {archivedMessages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-20 space-y-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px bg-neon-blue/20 flex-grow" />
              <h2 className="text-xs font-mono text-neon-blue tracking-widest uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                Archived Transmissions
              </h2>
              <div className="h-px bg-neon-blue/20 flex-grow" />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {archivedMessages.map((msg, idx) => (
                <div key={idx} className="glass p-6 rounded-2xl border-white/5 font-mono text-xs text-white/40 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-neon-blue uppercase">PKT_ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
                    <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-[10px] sm:text-xs">
                    <div>
                      <span className="block text-white/20 uppercase tracking-tighter">Sender</span>
                      <span className="text-white/80">{msg.name} ({msg.email})</span>
                    </div>
                    <div>
                      <span className="block text-white/20 uppercase tracking-tighter">Origin</span>
                      <span className="text-white/80">{msg.companyName} / {msg.role}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/5">
                    <span className="block text-white/20 uppercase tracking-tighter mb-1">Encrypted Payload Content</span>
                    <p className="text-white/60 line-clamp-1 italic italic">"{msg.message}"</p>
                  </div>
                  <div className="text-[9px] text-neon-purple/50 flex justify-between pt-2">
                    <span>PROTOCOL: SECURE_POST</span>
                    <span>STATUS: DELIVERED_TO_ENDPOINT</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
      <Footer />
    </main>
  );
}
