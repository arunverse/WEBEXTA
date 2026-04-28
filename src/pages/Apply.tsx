import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import Footer from '../components/Footer';

const AI_ROLES = [
  "AI Engineer",
  "Data Scientist",
  "ML Ops Engineer",
  "Prompt Engineer",
  "AI Marketing Strategist",
  "Growth Hacker",
  "Performance Marketing Lead",
  "Social Media Engineer",
  "Business Development Manager",
  "Product Manager (AI)",
  "Full Stack Developer",
  "Data Engineer"
];

export default function Apply() {
  useEffect(() => {
    document.title = "Apply Now | EBEXTA Careers";
  }, []);
  const [searchParams] = useSearchParams();
  const initialRoleFromUrl = searchParams.get('role') || '';
  
  // Ensure the URL role is either in the list or we allow it as a one-off
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: initialRoleFromUrl,
    portfolio: '',
    experience: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [debugError, setDebugError] = useState<{message: string, details?: string} | null>(null);
  const [systemStatus, setSystemStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setDebugError(null);
    setSystemStatus('INITIATING CANDIDATE HANDSHAKE...');
    
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getFullYear()).slice(-2)}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;

    const submissionData = { 
      ...formData, 
      date: dateStr,
      time: timeStr,
      type: 'CAREER_APPLICATION',
      timestamp: now.toISOString() 
    };
    
    try {
      setSystemStatus('ENCRYPTING DOSSIER...');
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setSystemStatus('UPLOADING TO HR ARCHIVE...');
      const response = await fetch('/api/apply', {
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
        console.error('Non-JSON Response detected:', text);
        throw new Error('SERVER_COMM_FAILURE: Received non-standard response from gateway.');
      }

      if (response.ok) {
        setSystemStatus('TRANSMISSION COMPLETED');
        setIsSubmitting(false);
        setIsSuccess(true);
        console.log('Application lodged successfully:', data);
        setFormData({ name: '', email: '', role: '', portfolio: '', experience: '', message: '' });
        setTimeout(() => {
          setIsSuccess(false);
          setSystemStatus(null);
        }, 8000);
      } else {
        setIsSubmitting(false);
        setSystemStatus('TRANSMISSION REJECTED');
        const errObj = {
          message: data.error || 'The system rejected the application.',
          details: data.details || 'Check console for raw transmission logs.'
        };
        setDebugError(errObj);
        console.error('Submission Rejected:', errObj);
      }
    } catch (error: any) {
      console.error('Fatal Application Error:', error);
      setIsSubmitting(false);
      setDebugError({
        message: 'NETWORK_LINK_FAILURE',
        details: error.message || 'Dossier upload timed out or was interrupted.'
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tighter mb-6 uppercase">
            CANDIDATE <span className="text-gradient">DOSSIER</span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto font-light">
            Ready to engineer the future? Submit your professional encryption details below to join our elite task force.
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
                <label className="text-xs font-mono text-neon-blue tracking-widest uppercase">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Full Name" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-neon-blue tracking-widest uppercase">Email Address</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Email Address" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-neon-blue tracking-widest uppercase">Target Role</label>
                <select 
                  required 
                  name="role" 
                  value={formData.role} 
                  onChange={handleChange} 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled className="bg-black">Select Position</option>
                  {AI_ROLES.map(role => (
                    <option key={role} value={role} className="bg-black">{role}</option>
                  ))}
                  {/* Allow URL-passed role if not in list */}
                  {initialRoleFromUrl && !AI_ROLES.includes(initialRoleFromUrl) && (
                    <option value={initialRoleFromUrl} className="bg-black">{initialRoleFromUrl}</option>
                  )}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-neon-blue tracking-widest uppercase">Portfolio / LinkedIn URL</label>
                <input required type="url" name="portfolio" value={formData.portfolio} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="https://..." />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-mono text-neon-blue tracking-widest uppercase">Experience / Key Achievements</label>
                <input required type="text" name="experience" value={formData.experience} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors" placeholder="Experience" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-mono text-neon-blue tracking-widest uppercase">Cover Message / Why Ebexta?</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-blue/50 transition-colors resize-none" placeholder="Message" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-white text-black font-bold tracking-wide hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-4 uppercase"
            >
              {isSubmitting ? systemStatus : isSuccess ? 'APPLICATION LODGED ✓' : 'UPLOAD DOSSIER'}
            </button>

            {debugError && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="mt-4 p-6 rounded-xl bg-red-500/10 border border-red-500/20 text-center space-y-2"
              >
                <div className="text-red-400 text-xs font-mono font-bold tracking-tighter uppercase">
                  SYSTEM ERROR: {debugError.message.toUpperCase()}
                </div>
                {debugError.details && (
                  <div className="text-[10px] font-mono text-white/30 italic">
                    {debugError.details}
                  </div>
                )}
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
      <Footer />
    </main>
  );
}
