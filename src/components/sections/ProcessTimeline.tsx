import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

interface ProcessStep {
  title: string;
  description: string;
}

interface ProcessTimelineProps {
  title: string;
  steps: ProcessStep[];
}

export function ProcessTimeline({ title, steps }: ProcessTimelineProps) {
  return (
    <div className="py-24 bg-[#020817]">
      <Container>
        <SectionHeading title="Methodology" subtitle={title} centered />
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative flex gap-6 md:gap-8 items-start"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-lg z-10 relative">
                  {idx + 1}
                </div>
                {idx !== steps.length - 1 && (
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: 'calc(100% + 2rem)' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.15 }}
                    className="absolute left-6 top-12 w-px bg-cyan-500/30" 
                  />
                )}
                <div className="pt-2">
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
