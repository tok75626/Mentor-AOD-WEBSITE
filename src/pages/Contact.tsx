import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Mail, MapPin, Phone, Clock, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', company: '', email: '', phone: '', inquiry: 'general', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', company: '', email: '', phone: '', inquiry: 'general', message: '' });
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500/60 focus:bg-white/8 transition-all text-sm";

  return (
    <div className="min-h-screen pt-24 pb-32">
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionHeading
            title="Enterprise Consultation"
            subtitle="Connect with our systems architects to discuss your operational challenges."
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-cyan-500/20 p-8" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.08))' }}>
              <h3 className="text-xl font-bold text-white mb-6">Contact Infrastructure</h3>
              <div className="space-y-5">
                {[
                  { Icon: MapPin, color: '#06b6d4', label: 'Germany Operations', value: 'Frankfurt am Main\nHesse, Germany' },
                  { Icon: Mail, color: '#8b5cf6', label: 'Direct Inquiry', value: 'systems@mentoraod.de' },
                  { Icon: Phone, color: '#ec4899', label: 'Enterprise Support', value: '+49 (0) 69 1234 5678' },
                  { Icon: Clock, color: '#10b981', label: 'Response SLA', value: 'Under 24 hours' },
                ].map(({ Icon, color, label, value }, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}40` }}>
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm">{label}</p>
                      <p className="text-gray-400 text-sm mt-0.5 whitespace-pre-line">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social */}
            <div className="rounded-2xl border border-white/8 p-6" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Connect With Us</p>
              <div className="flex gap-3">
                {[
                  { Icon: Twitter, color: '#1DA1F2', href: 'https://twitter.com/mentoraod' },
                  { Icon: Linkedin, color: '#0A66C2', href: 'https://linkedin.com/company/mentoraod' },
                  { Icon: Instagram, color: '#E1306C', href: 'https://instagram.com/mentoraod' },
                ].map(({ Icon, color, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-400 transition-all"
                    style={{ border: `1px solid ${color}30`, background: `${color}10` }}
                    onMouseEnter={e => (e.currentTarget.style.color = color)}
                    onMouseLeave={e => (e.currentTarget.style.color = '')}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 rounded-2xl border border-white/8 p-8 md:p-10"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                  style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}
                >
                  <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-3">Inquiry Received</h3>
                <p className="text-gray-400 max-w-md mx-auto mb-8 text-sm">
                  Your request has been routed to our systems architecture team. We will be in touch within 24 hours.
                </p>
                <Button onClick={() => setIsSubmitted(false)}>Submit Another Inquiry</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-gray-300">Full Name</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Schmidt" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-semibold text-gray-300">Company Name</label>
                    <input type="text" id="company" name="company" required value={formData.company} onChange={handleChange} placeholder="Acme GmbH" className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-gray-300">Corporate Email</label>
                    <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@company.de" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-gray-300">Phone (Optional)</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+49 ..." className={inputClass} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="inquiry" className="text-sm font-semibold text-gray-300">Inquiry Type</label>
                  <select id="inquiry" name="inquiry" value={formData.inquiry} onChange={handleChange} className={inputClass}>
                    <option value="general" className="bg-gray-900">General Consultation</option>
                    <option value="seo" className="bg-gray-900">SEO Systems Integration</option>
                    <option value="web" className="bg-gray-900">Web Architecture & Development</option>
                    <option value="ai" className="bg-gray-900">AI Automation Workflows</option>
                    <option value="white_label" className="bg-gray-900">White-Label Partnership</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-gray-300">Project Details</label>
                  <textarea id="message" name="message" rows={4} required value={formData.message} onChange={handleChange} placeholder="Describe your operational challenge or project scope..." className={`${inputClass} resize-none`} />
                </div>
                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </span>
                  ) : 'Submit Inquiry Request'}
                </Button>
                <p className="text-xs text-center text-gray-600 mt-2">
                  By submitting, you consent to data processing under GDPR regulations.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
