import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const cases = [
  {
    client: 'Regional Medical Clinic',
    title: 'How we automated patient onboarding and boosted local search visibility',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    metric1: '85%',
    metric1Label: 'Intake Time Reduced',
    metric2: '+312%',
    metric2Label: 'Search Visibility',
    avatars: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    ]
  },
  {
    client: 'B2B Manufacturing Firm',
    title: 'How we 5x\'ed leads for a legacy manufacturing firm with headless tech',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop',
    metric1: '-74%',
    metric1Label: 'Page Load Speed',
    metric2: '+115%',
    metric2Label: 'Conversion Rate',
    avatars: [
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    ]
  },
  {
    client: 'Commercial Real Estate',
    title: 'How we launched an AI agent that pre-qualifies leads 24/7',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
    metric1: '120h/mo',
    metric1Label: 'Agent Hours Saved',
    metric2: '+205%',
    metric2Label: 'Pre-qualified Leads',
    avatars: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    ]
  },
  {
    client: 'FinTech Startup',
    title: 'How we drove 1,000s of qualified leads in the first quarter',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop',
    metric1: '~5k',
    metric1Label: 'Leads generated',
    metric2: '0-100k',
    metric2Label: 'monthly traffic',
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    ]
  },
];

const industries = [
  { name: 'Industrial Manufacturing', description: 'Digitizing legacy supply chains and procurement operations.', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop' },
  { name: 'Healthcare & Clinics', description: 'Automating patient onboarding and HIPAA-compliant data flows.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop' },
  { name: 'B2B SaaS & Tech', description: 'Scaling enterprise go-to-market pipelines and organic search.', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=800&auto=format&fit=crop' },
  { name: 'Commercial Real Estate', description: 'AI-driven lead qualification and property portfolio management.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop' },
  { name: 'Financial Services', description: 'Secure infrastructure for fintech startups and legacy institutions.', image: 'https://images.unsplash.com/photo-1611095562057-25102a0a2df3?q=80&w=800&auto=format&fit=crop' },
  { name: 'Corporate Law', description: 'Streamlining document management and client intake processes.', image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop' }
];

const testimonials = [
  {
    quote: "Mentor AOD completely transformed our digital infrastructure. Their rigorous, systems-oriented approach resulted in a 3x increase in qualified leads within the first two quarters.",
    author: "Elena Rodriguez",
    role: "CMO, Regional Medical Clinic",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop"
  },
  {
    quote: "We needed a partner who understood enterprise complexities. Their execution on our headless commerce migration was flawless, saving us thousands of hours in manual work.",
    author: "Thomas Fischer",
    role: "VP Operations, B2B Manufacturing",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
  }
];

const whitepapers = [
  {
    title: "The Future of B2B Lead Automation",
    description: "An in-depth analysis of how AI and headless architecture are replacing traditional SDRs in 2026.",
    image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=800&auto=format&fit=crop",
    readTime: "12 min read"
  },
  {
    title: "Enterprise SEO for Complex Industries",
    description: "Our proprietary blueprint for capturing high-intent search traffic in highly regulated markets.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    readTime: "15 min read"
  }
];

export default function CaseStudies() {
  return (
    <div className="min-h-screen pt-24 pb-32">
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <SectionHeading
            title="What compounding organic growth actually looks like"
            subtitle="Real engagements, real numbers, no marketing fluff. Each case is a multi-month build with measurable pipeline impact — not a one-off campaign."
          />
        </motion.div>

        {/* Masonry / Grid for Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32 mt-12">
          {cases.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-white/10 bg-[#0a0f1c] overflow-hidden flex flex-col"
            >
              <div className="h-48 w-full overflow-hidden relative">
                <img 
                  src={study.image} 
                  alt={study.client} 
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="font-bold text-white text-sm mb-2">{study.client}</div>
                <h3 className="font-semibold text-gray-300 text-base leading-snug mb-6 flex-grow">
                  {study.title}
                </h3>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-xl font-bold text-cyan-400">{study.metric1}</div>
                    <div className="text-xs text-gray-500 font-medium">{study.metric1Label}</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-cyan-400">{study.metric2}</div>
                    <div className="text-xs text-gray-500 font-medium">{study.metric2Label}</div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <div className="text-xs text-gray-600 mb-2">Key people on this case</div>
                  <div className="flex -space-x-2">
                    {study.avatars.map((avatar, i) => (
                      <img 
                        key={i} 
                        src={avatar} 
                        alt="Team member" 
                        className="w-8 h-8 rounded-full border-2 border-[#0a0f1c]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Satisfaction */}
        <div className="mb-32">
          <SectionHeading title="Client Satisfaction" subtitle="What our partners say about our execution and results." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[rgba(255,255,255,0.03)] border border-white/10 p-8 rounded-2xl flex flex-col relative"
              >
                <div className="absolute top-6 right-8 text-6xl text-cyan-500/20 font-serif">"</div>
                <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="mt-auto flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.author} className="w-14 h-14 rounded-full border-2 border-cyan-500/30 object-cover" />
                  <div>
                    <div className="text-white font-bold">{testimonial.author}</div>
                    <div className="text-cyan-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="mb-32">
          <SectionHeading title="Industry Competence Verticals" subtitle="Specialized operational experience across major economic sectors." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {industries.map((industry, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-[#0a0f1c] overflow-hidden"
              >
                <div className="h-40 w-full overflow-hidden">
                  <img 
                    src={industry.image} 
                    alt={industry.name} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{industry.name}</h3>
                    <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{industry.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* White Papers */}
        <div>
          <SectionHeading title="Research & White Papers" subtitle="Proprietary insights and technical breakdowns from our engineering team." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
            {whitepapers.map((paper, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col sm:flex-row bg-[rgba(255,255,255,0.03)] border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-colors cursor-pointer group"
              >
                <div className="w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden">
                  <img 
                    src={paper.image} 
                    alt={paper.title} 
                    className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center sm:w-3/5">
                  <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">{paper.readTime}</div>
                  <h4 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{paper.title}</h4>
                  <p className="text-sm text-gray-400 mb-4">{paper.description}</p>
                  <div className="flex items-center text-cyan-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                    Download PDF <ArrowUpRight className="w-4 h-4 ml-1" />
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
