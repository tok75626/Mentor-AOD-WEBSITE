import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

import { BarChart3, Database, Workflow, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15 } }),
};

const services = [
  {
    icon: BarChart3,
    title: 'Enterprise SEO Systems',
    color: '#06b6d4',
    desc: 'Engineered visibility systems designed to capture high-intent enterprise traffic and dominate local and national search rankings in Germany. We deploy scalable architectures that turn organic search into a predictable revenue channel.',
    features: ['Local SEO', 'Technical SEO', 'SEO Audits', 'Competitor Analysis', 'AEO', 'GEO', 'Content Optimization'],
    href: '/services/seo',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop'
  },
  {
    icon: Database,
    title: 'Web Design & Development',
    color: '#8b5cf6',
    desc: 'Scalable UI/UX systems and high-performance digital platforms built on robust enterprise architecture. We engineer custom headless solutions and high-converting landing pages tailored for B2B procurement cycles.',
    features: ['Business Websites', 'Landing Pages', 'WordPress Development', 'UI/UX Systems', 'Mobile Optimization', 'Speed Optimization'],
    href: '/services/web-development',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop'
  },
  {
    icon: Workflow,
    title: 'AI Automation & Agents',
    color: '#ec4899',
    desc: 'Process-driven intelligent workflows and automation systems that scale operational capabilities without increasing headcount. From autonomous customer support to CRM data entry, we automate the mundane.',
    features: ['CRM Automation', 'WhatsApp Automation', 'AI Chatbots', 'Workflow Systems', 'AI Customer Support', 'Lead Automation', 'Email Automation'],
    href: '/services/ai-automation',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop'
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-24 pb-32" style={{ background: 'transparent' }}>
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionHeading
            title="Enterprise Service Architecture"
            subtitle="Comprehensive digital infrastructure systems for serious businesses."
          />
        </motion.div>

        {/* Service Cards */}
        <div className="space-y-12 mb-32">
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8 }}
                whileHover={{ translateY: -4 }}
              >
                <div
                  className="rounded-3xl border p-8 md:p-10 flex flex-col lg:flex-row gap-10 items-center transition-all duration-400 overflow-hidden relative"
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    borderColor: `${svc.color}20`,
                    boxShadow: `0 10px 50px -10px ${svc.color}15`,
                  }}
                >
                  <div className="absolute top-0 left-0 w-2 h-full" style={{ backgroundColor: svc.color }}></div>
                  
                  <motion.div 
                    initial={{ opacity: 0, x: -50, scale: 0.95 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-1/3 h-64 lg:h-80 rounded-2xl overflow-hidden relative border border-white/5 shadow-2xl"
                  >
                    <motion.img 
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.8 }}
                      src={svc.image} 
                      alt={svc.title} 
                      className="w-full h-full object-cover opacity-80" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#020817]/80 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                       <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="h-14 w-14 rounded-xl flex items-center justify-center mb-4 backdrop-blur-md"
                        style={{ background: `${svc.color}30`, border: `1px solid ${svc.color}50` }}
                      >
                        <Icon className="h-7 w-7 text-white" />
                      </motion.div>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="w-full lg:w-2/3 flex flex-col justify-center"
                  >
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-4 border w-max" style={{ color: svc.color, borderColor: `${svc.color}40`, backgroundColor: `${svc.color}10` }}>
                      Core System
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">{svc.title}</h3>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">{svc.desc}</p>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-2 mb-8">
                      {svc.features.map((f, i) => (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.4 + (i * 0.1) }}
                          viewport={{ once: true }}
                          key={i} 
                          className="flex items-center text-sm font-medium text-gray-300"
                        >
                          <CheckCircle2 className="h-4 w-4 mr-2 flex-shrink-0" style={{ color: svc.color }} />
                          {f}
                        </motion.div>
                      ))}
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.7 }}
                      viewport={{ once: true }}
                    >
                      <Link to={svc.href}>
                        <Button size="lg" className="group text-sm font-bold shadow-lg" style={{ backgroundColor: svc.color, color: '#fff' }}>
                          Explore Architecture
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Process Steps */}
        <div className="mb-32">
          <SectionHeading title="Operational Execution Process" subtitle="Our structured methodology for delivering robust digital systems." />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'System Discovery', desc: 'Analyzing existing infrastructure and defining architectural requirements.' },
              { step: '02', title: 'Engineering & Design', desc: 'Developing technical blueprints and UI frameworks.' },
              { step: '03', title: 'Implementation', desc: 'Executing the build with strict QA protocols.' },
              { step: '04', title: 'Deployment & Scale', desc: 'Launching the system and implementing ongoing optimization cycles.' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ scale: 1.05, rotateY: 6 }}
                style={{ transformStyle: 'preserve-3d', perspective: 800 }}
              >
                <div className="rounded-xl border border-white/8 p-6 text-center h-full" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-lg mx-auto mb-4" style={{ background: 'rgba(6,182,212,0.15)', color: '#06b6d4', border: '1px solid rgba(6,182,212,0.4)' }}>
                    {item.step}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-32">
          <SectionHeading title="Core Technology Infrastructure" subtitle="Enterprise-grade systems powering our solutions." />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {['React & Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS / Azure', 'Docker', 'Python', 'OpenAI / LLMs', 'GraphQL', 'Redis', 'TailwindCSS', 'Figma'].map((tech, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.08, rotateY: 8 }}
                className="rounded-lg border border-white/8 py-3 px-4 text-center text-sm font-medium text-gray-300"
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engagement Models */}
        <div>
          <SectionHeading title="Engagement Models" subtitle="Flexible structuring aligned with corporate procurement and project lifecycles." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Project-Based Deployment', desc: 'End-to-end delivery of defined-scope systems with strict milestones and QA phases.', ideal: 'Ideal for complete system rebuilds or standalone digital products.', color: '#06b6d4' },
              { title: 'Dedicated Engineering Teams', desc: 'Integrated, scalable engineering pods as a seamless extension of your IT capabilities.', ideal: 'Ideal for continuous product development and long-term scaling.', color: '#8b5cf6' },
              { title: 'Operational Retainer (SLA)', desc: 'Guaranteed monthly allocations for infrastructure maintenance, SEO, and system monitoring.', ideal: 'Ideal for mission-critical systems requiring continuous uptime and optimization.', color: '#ec4899' },
            ].map((model, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ rotateY: 5, rotateX: -3, translateY: -8 }}
                style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              >
                <div className="rounded-xl border p-8 h-full" style={{ background: 'rgba(255,255,255,0.03)', borderColor: `${model.color}30`, borderTop: `3px solid ${model.color}` }}>
                  <h4 className="text-xl font-bold text-white mb-3">{model.title}</h4>
                  <p className="text-gray-400 text-sm mb-6">{model.desc}</p>
                  <div className="rounded-lg p-3" style={{ background: `${model.color}10`, border: `1px solid ${model.color}20` }}>
                    <span className="text-xs font-bold uppercase tracking-wider block mb-1" style={{ color: model.color }}>Use Case</span>
                    <p className="text-sm text-gray-300">{model.ideal}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
