import { motion } from 'framer-motion';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ShieldCheck, Globe, Trophy, ArrowRight, Code } from 'lucide-react';
import { Button } from '../components/ui/Button';



const teamMembers = [
  { name: 'Dr. Lukas Weber', role: 'Chief Engineering Officer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', bio: 'Former Lead Architect at major tech firms. Specializes in scalable infrastructure and high-availability systems.' },
  { name: 'Sarah Schmidt', role: 'VP of Digital Operations', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', bio: 'Expert in operational efficiency and cross-functional team alignment. Drives execution of complex digital transformations.' },
  { name: 'Marcus Mueller', role: 'Head of Infrastructure', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', bio: 'Cloud-native expert. Secures and scales enterprise architectures with cutting-edge deployment pipelines.' },
  { name: 'Elena Fischer', role: 'Lead Automation Engineer', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop', bio: 'Pioneers AI-driven workflows that eliminate manual bottlenecks and accelerate go-to-market strategies.' },
];

const awards = [
  { title: 'Best B2B Digital Infrastructure', org: 'German Tech Excellence Awards', year: '2026', icon: Trophy, description: 'Recognized for building robust, scalable digital ecosystems for mid-market enterprises.' },
  { title: 'Top 50 Enterprise Agencies', org: 'Global Digital Review', year: '2025', icon: Globe, description: 'Listed among the most impactful agencies driving measurable B2B pipeline growth.' },
  { title: 'Innovation in AI Automation', org: 'TechForward Summit', year: '2025', icon: Code, description: 'Awarded for deploying autonomous agents that significantly reduce manual workloads.' },
  { title: 'Excellence in Client Operations', org: 'B2B Services Europe', year: '2024', icon: ShieldCheck, description: 'Honored for transparent communication, strict SLA adherence, and operational reliability.' },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-32">
      {/* About Us Section */}
      <section id="about-us" className="mb-32 scroll-mt-24">
        <Container>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              title="Operational Maturity"
              subtitle="Mentor AOD is an enterprise digital systems agency focused on structured execution and measurable outcomes."
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h3 className="text-2xl font-bold text-white mb-5">Our Methodology</h3>
              <p className="text-gray-400 leading-relaxed mb-4 text-sm">
                We operate strictly as an enterprise infrastructure partner, moving beyond the chaotic "freelancer" or "creative agency" models. Our focus is on building scalable digital systems that drive predictable business growth.
              </p>
              <p className="text-gray-400 leading-relaxed text-sm">
                Every system we deploy—whether it's an SEO architecture, a custom web application, or an AI workflow—is governed by stringent standard operating procedures (SOPs) and rigorous quality assurance pipelines. We engineer reliability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-white/8 p-8 flex items-center justify-center bg-[rgba(255,255,255,0.03)]"
            >
              <div className="text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-black text-3xl" style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>M</div>
                <p className="font-bold text-white text-lg">Mentor AOD</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">Munich, Germany</p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Awards Section */}
      <section id="awards" className="mb-32 scroll-mt-24 bg-white/5 py-24 border-y border-white/10">
        <Container>
          <SectionHeading title="Industry Recognition" subtitle="Validated excellence in enterprise systems and digital infrastructure." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, idx) => {
              const Icon = award.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border border-white/10 bg-[#020817] text-center flex flex-col h-full hover:border-cyan-500/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full mx-auto bg-cyan-500/10 flex items-center justify-center mb-4 border border-cyan-500/20">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h4 className="font-bold text-white text-lg mb-2">{award.title}</h4>
                  <p className="text-sm text-cyan-500/80 mb-3">{award.org}</p>
                  <p className="text-xs text-gray-400 mb-6 flex-grow">{award.description}</p>
                  <div className="mt-auto text-xs font-bold text-white bg-white/10 py-1 px-3 rounded-full inline-block mx-auto">{award.year}</div>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Team Section */}
      <section id="team" className="mb-32 scroll-mt-24">
        <Container>
          <SectionHeading title="Executive Operations Team" subtitle="Engineered by systems-thinkers and technical architects." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group text-center bg-[rgba(255,255,255,0.02)] border border-white/5 rounded-2xl p-6 hover:border-cyan-500/20 hover:bg-[rgba(255,255,255,0.04)] transition-all"
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-5 border-4 border-[#020817] shadow-lg group-hover:border-cyan-500/30 transition-colors">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h4 className="font-bold text-white text-lg">{member.name}</h4>
                <p className="text-sm text-cyan-400 font-medium mb-4">{member.role}</p>
                <p className="text-xs text-gray-400 leading-relaxed border-t border-white/10 pt-4">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Careers Section */}
      <section id="careers" className="scroll-mt-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto rounded-3xl border border-cyan-500/20 p-12 text-center"
            style={{ background: 'linear-gradient(180deg, rgba(6,182,212,0.05) 0%, rgba(2,8,23,0) 100%)' }}
          >
            <h3 className="text-3xl font-bold text-white mb-4">Build the future of digital infrastructure</h3>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              We are constantly looking for rigorous, systems-oriented engineers, SEO specialists, and operators to join our team in Munich and remote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">
                View Open Positions
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 hover:bg-white/5">
                Learn our Culture <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
