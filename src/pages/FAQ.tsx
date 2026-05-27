import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What are the typical timelines for SEO System implementation?',
    answer: 'Initial technical SEO audits and foundational architectural fixes are deployed within 14–21 business days. However, measurable organic growth systems require a minimum 6-month operational commitment to index properly and build domain authority against competitors.',
    color: '#06b6d4',
  },
  {
    question: 'How does the AI automation integration process work?',
    answer: 'We begin with a Workflow Mapping diagnostic to identify manual bottlenecks. We then design a custom logic architecture, build the AI agent or automation pipeline in an isolated staging environment, run simulated stress tests, and finally deploy to production with comprehensive staff training.',
    color: '#8b5cf6',
  },
  {
    question: 'Do you only serve businesses within Germany?',
    answer: 'Our core operational focus and compliance structures (including strict GDPR adherence) are optimized for the German market and DACH region. We do accept international enterprise clients requiring high-fidelity German engineering standards on a case-by-case basis.',
    color: '#ec4899',
  },
  {
    question: 'Are your systems GDPR compliant?',
    answer: 'Absolutely. Data privacy and security are foundational to our architecture. We implement strict data processing agreements, localized European server hosting configurations, zero-cookie tracking alternatives where applicable, and fully compliant consent management platforms.',
    color: '#10b981',
  },
  {
    question: 'How do you handle maintenance and system support post-deployment?',
    answer: 'We offer structured Service Level Agreements (SLAs) that include continuous uptime monitoring, security patching, monthly technical SEO sweeps, and dedicated engineering support hours to ensure your operational infrastructure remains optimal.',
    color: '#f59e0b',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen pt-24 pb-32">
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionHeading
            title="Operational FAQs"
            subtitle="Clear answers regarding our systems, timelines, and enterprise procedures."
          />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ scale: openIndex === idx ? 1 : 1.01 }}
            >
              <div
                className="rounded-2xl border overflow-hidden transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderColor: openIndex === idx ? `${faq.color}50` : 'rgba(255,255,255,0.08)',
                  boxShadow: openIndex === idx ? `0 0 30px ${faq.color}15` : 'none',
                  borderLeft: `4px solid ${faq.color}`,
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
                  aria-expanded={openIndex === idx}
                >
                  <span className="font-semibold text-white pr-6 flex items-center gap-3">
                    <span className="text-xs font-black px-2 py-0.5 rounded" style={{ color: faq.color, background: `${faq.color}20` }}>Q</span>
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === idx ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 flex-shrink-0" style={{ color: faq.color }} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t" style={{ borderColor: `${faq.color}20` }}>
                        <div className="flex gap-3 pt-4">
                          <span className="text-xs font-black px-2 py-0.5 rounded h-fit mt-0.5 text-gray-400 bg-white/5">A</span>
                          <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
