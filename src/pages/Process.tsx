import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Search, PenTool, Rocket, Settings2, Shield, Lock } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' } }),
};

const steps = [
  {
    id: '01',
    title: 'Analysis',
    icon: Search,
    color: '#06b6d4',
    description: 'Deep diagnostic review of current infrastructure, competitive positioning, and operational bottlenecks.',
    details: ['System Audits', 'Data Diagnostics', 'Gap Analysis', 'Competitor Profiling'],
  },
  {
    id: '02',
    title: 'Strategy',
    icon: PenTool,
    color: '#8b5cf6',
    description: 'Engineering a custom blueprint mapping digital investments to measurable operational outcomes.',
    details: ['Architecture Design', 'Workflow Mapping', 'KPI Definition', 'Resource Allocation'],
  },
  {
    id: '03',
    title: 'Execution',
    icon: Rocket,
    color: '#ec4899',
    description: 'Structured, sprint-based deployment of systems with rigorous quality assurance checks.',
    details: ['Agile Development', 'System Integration', 'A/B Testing', 'QA Protocols'],
  },
  {
    id: '04',
    title: 'Optimization',
    icon: Settings2,
    color: '#10b981',
    description: 'Continuous refinement and scaling of implemented systems to ensure maximum enterprise efficiency.',
    details: ['Performance Tracking', 'Iterative Improvements', 'Scale Operations', 'Maintenance'],
  },
];

export default function Process() {
  return (
    <div className="min-h-screen pt-24 pb-32">
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionHeading
            title="Operational Execution Process"
            subtitle="Our 4-step structured methodology for delivering reliable enterprise systems."
          />
        </motion.div>

        {/* Main Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                custom={idx}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                whileHover={{ rotateY: 8, rotateX: -4, translateY: -12, scale: 1.02 }}
                style={{ transformStyle: 'preserve-3d', perspective: 800 }}
              >
                <div
                  className="rounded-2xl border p-6 h-full relative overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    borderColor: `${step.color}30`,
                    borderTop: `3px solid ${step.color}`,
                  }}
                >
                  {/* Step number bg */}
                  <div className="absolute top-4 right-4 text-6xl font-black opacity-5 text-white select-none">{step.id}</div>

                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: `${step.color}15`, border: `1px solid ${step.color}40` }}
                  >
                    <Icon className="h-7 w-7" style={{ color: step.color }} />
                  </div>

                  <div
                    className="text-xs font-black mb-3 px-2 py-0.5 rounded inline-block"
                    style={{ color: step.color, background: `${step.color}15` }}
                  >
                    STEP {step.id}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm mb-5">{step.description}</p>

                  <ul className="space-y-2">
                    {step.details.map((d, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full mr-2 flex-shrink-0" style={{ background: step.color }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Risk Management */}
        <div className="mb-20">
          <SectionHeading title="Risk Management & Compliance" subtitle="Strict engineering governance to prevent operational downtime." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Shield,
                color: '#06b6d4',
                title: 'Zero-Downtime Deployment',
                desc: 'We utilize blue-green deployment architectures and robust staging environments to ensure live system updates never interrupt your core business operations.',
                bullets: ['Automated CI/CD Pipelines', 'Real-time Rollback Protocols', 'Load Balancing & Traffic Shifting'],
              },
              {
                icon: Lock,
                color: '#8b5cf6',
                title: 'Data Security & GDPR',
                desc: 'All systems are engineered with privacy-by-design. We execute rigorous penetration testing and ensure all data handling mechanisms comply with European privacy laws.',
                bullets: ['End-to-End Encryption', 'Localized EU Server Hosting', 'ISO 27001 Compliant Workflows'],
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  whileHover={{ rotateY: 5, translateY: -6 }}
                  style={{ transformStyle: 'preserve-3d', perspective: 900 }}
                >
                  <div className="rounded-2xl border p-8 h-full" style={{ background: 'rgba(255,255,255,0.03)', borderColor: `${item.color}30`, borderTop: `3px solid ${item.color}` }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${item.color}15`, border: `1px solid ${item.color}40` }}>
                      <Icon className="h-6 w-6" style={{ color: item.color }} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                    <p className="text-gray-400 text-sm mb-5">{item.desc}</p>
                    <ul className="space-y-2">
                      {item.bullets.map((b, i) => (
                        <li key={i} className="text-sm text-gray-300 flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full mr-2" style={{ background: item.color }} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Handover Protocol */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto rounded-2xl border border-cyan-500/20 p-12 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(139,92,246,0.08))' }}
        >
          <div className="absolute inset-0 rounded-2xl" style={{ background: 'radial-gradient(circle at center, rgba(6,182,212,0.1) 0%, transparent 70%)' }} />
          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-white mb-4">The Handover Protocol</h3>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto mb-8">
              We don't hold your infrastructure hostage. Upon project completion, we provide exhaustive documentation, administrator training sessions, and full transfer of intellectual property and server controls.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['Codebase Transfer', 'Admin Training', 'SOP Documentation'].map((item, i) => (
                <span key={i} className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-cyan-400 border border-cyan-500/30 bg-cyan-500/10">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
