import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ArrowRight, CheckCircle2, Activity, TrendingUp, Zap, BarChart3, Database, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hero3D } from '../components/canvas/Hero3D';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="pt-28 pb-24 md:pt-36 md:pb-32 overflow-hidden relative">
        <Hero3D />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-xs font-semibold text-cyan-400 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Germany-Focused Enterprise Systems
              </motion.div>

              <motion.h1 {...fadeUp(0.1)} className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6">
                AI & Web Systems{' '}
                <span className="gradient-text">Built to Scale</span>
              </motion.h1>

              <motion.p {...fadeUp(0.2)} className="text-lg text-gray-400 mb-8 max-w-xl leading-relaxed">
                Structured digital growth systems for businesses that need scalable execution, operational efficiency, and measurable performance.
              </motion.p>

              <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto group">
                    Book a Call
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Services
                  </Button>
                </Link>
              </motion.div>

              <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4 text-sm font-medium text-gray-500">
                {['GDPR Compliant', 'Process-Driven Delivery', 'Enterprise Workflows'].map((item, i) => (
                  <span key={i} className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-cyan-500 mr-2" />
                    {item}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Dashboard Widget */}
            <motion.div {...fadeUp(0.2)} className="relative lg:ml-auto w-full max-w-lg">
              <div className="rounded-2xl border border-white/8 overflow-hidden" style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(20px)' }}>
                <div className="px-4 py-3 flex items-center border-b border-white/8" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="flex space-x-1.5 mr-4">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="text-xs font-mono text-gray-500">System Dashboard // Active</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-white">Operational KPIs</h3>
                    <span className="text-xs font-bold px-2 py-1 rounded text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">● Live</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { Icon: Activity, label: 'Workflow Efficiency', value: '+84%', color: '#06b6d4' },
                      { Icon: TrendingUp, label: 'Organic Traffic Growth', value: '+120%', color: '#8b5cf6' },
                      { Icon: Zap, label: 'Automation Output', value: '99.9%', color: '#ec4899' },
                    ].map(({ Icon, label, value, color }, i) => (
                      <div key={i} className="p-4 rounded-xl border border-white/6 flex items-center justify-between" style={{ background: 'rgba(255,255,255,0.02)' }}>
                        <div className="flex items-center">
                          <Icon className="h-5 w-5 mr-3" style={{ color }} />
                          <span className="text-sm font-medium text-gray-300">{label}</span>
                        </div>
                        <span className="text-sm font-black" style={{ color }}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Projects Delivered', value: '450+' },
              { label: 'Hours Automated', value: '12,000+' },
              { label: 'SEO Campaigns', value: '85+' },
              { label: 'Efficiency Increase', value: '3x' },
            ].map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-black text-white mb-1">{metric.value}</div>
                <div className="text-xs font-semibold text-cyan-500 uppercase tracking-wider">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-24">
        <Container>
          <SectionHeading
            title="Enterprise Service Architecture"
            subtitle="Scalable systems designed to drive measurable growth and operational efficiency for German businesses."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: BarChart3, color: '#06b6d4', title: 'SEO Systems', href: '/services/seo',
                desc: 'Data-driven search engine optimization structured to capture high-intent enterprise traffic and dominate local markets.',
                features: ['Local & Technical SEO', 'Comprehensive SEO Audits', 'AEO & GEO Optimization', 'Content Architecture'],
              },
              {
                icon: Database, color: '#8b5cf6', title: 'Web Development', href: '/services/web-development',
                desc: 'High-performance business websites and scalable UI/UX systems built for conversion and reliability.',
                features: ['Business Websites & Landing Pages', 'WordPress Enterprise Dev', 'Mobile Optimization', 'Core Web Vitals Speed'],
              },
              {
                icon: Workflow, color: '#ec4899', title: 'AI Automation', href: '/services/ai-automation',
                desc: 'Intelligent workflow engineering and AI agents to streamline operations and eliminate manual processes.',
                features: ['CRM & Lead Automation', 'WhatsApp & AI Chatbots', 'Workflow Systems Design', 'AI Customer Support'],
              },
            ].map(({ icon: Icon, color, title, desc, features, href }, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                whileHover={{ rotateY: 6, rotateX: -3, translateY: -10 }}
                style={{ transformStyle: 'preserve-3d', perspective: 900 }}
              >
                <div
                  className="rounded-2xl border p-8 h-full flex flex-col"
                  style={{ background: 'rgba(255,255,255,0.03)', borderColor: `${color}30`, borderTop: `3px solid ${color}` }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${color}15`, border: `1px solid ${color}40` }}>
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                  <p className="text-gray-400 text-sm mb-5 leading-relaxed flex-grow">{desc}</p>
                  <ul className="space-y-2 mb-6">
                    {features.map((f, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-300">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 mr-2 flex-shrink-0" style={{ color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to={href}>
                    <Button variant="outline" className="w-full">Explore {title}</Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Industries */}
      <section className="py-24 border-t border-white/5" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <Container>
          <SectionHeading title="Industries We Serve" subtitle="Tailored digital infrastructure for structured businesses across Germany." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Clinics & Healthcare', 'Law Firms', 'Construction', 'Real Estate', 'Car Dealerships', 'B2B Services', 'Local Agencies', 'E-Commerce'].map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ scale: 1.05, rotateY: 8 }}
                style={{ transformStyle: 'preserve-3d', perspective: 600 }}
              >
                <div
                  className="p-5 rounded-xl border border-white/8 text-center group cursor-pointer transition-all hover:border-cyan-500/30"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                  <h4 className="font-semibold text-gray-300 group-hover:text-cyan-400 transition-colors text-sm">{industry}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(6,182,212,0.08) 0%, transparent 70%)' }} />
        <Container>
          <div className="text-center relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black mb-5 text-white"
            >
              Build Scalable Digital Systems<br />
              <span className="gradient-text">For Long-Term Growth</span>
            </motion.h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">Structured execution. Clear systems. Reliable delivery.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact">
                <Button size="lg">Schedule Consultation</Button>
              </Link>
              <Link to="/process">
                <Button size="lg" variant="outline">Discuss Your Project</Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
