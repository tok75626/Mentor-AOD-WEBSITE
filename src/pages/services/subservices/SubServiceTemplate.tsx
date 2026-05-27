import React from 'react';
import { HeroSection } from '../../../components/sections/HeroSection';
import { ProcessTimeline } from '../../../components/sections/ProcessTimeline';
import { FaqAccordion } from '../../../components/sections/FaqAccordion';
import { CtaBanner } from '../../../components/sections/CtaBanner';
import { Container } from '../../../components/ui/Container';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SubServiceTemplateProps {
  heroHeadline: string;
  heroSubheadline: string;
  problemIntro: string;
  features: string[];
  benefits: string[];
  processSteps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  parentServiceLink: string;
  parentServiceName: string;
  relatedServices: { name: string; link: string }[];
}

export function SubServiceTemplate({
  heroHeadline,
  heroSubheadline,
  problemIntro,
  features,
  benefits,
  processSteps,
  faqs,
  parentServiceLink,
  parentServiceName,
  relatedServices
}: SubServiceTemplateProps) {
  return (
    <div className="min-h-screen pt-24 bg-[#020817]">
      {/* 1. Hero */}
      <HeroSection 
        headline={heroHeadline}
        subheadline={heroSubheadline}
      />
      
      {/* 2. Problem Intro */}
      <div className="py-24 bg-white/5 border-y border-white/5">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">The Challenge</h2>
            <p className="text-xl text-gray-400 leading-relaxed">{problemIntro}</p>
          </div>
        </Container>
      </div>

      {/* 3. Features & Benefits */}
      <div className="py-24 bg-[#020817]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">What's Included</h3>
              <ul className="space-y-4">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Key Benefits</h3>
              <ul className="space-y-4">
                {benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2.5 shrink-0" />
                    <span className="text-gray-300 font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </div>

      {/* 4. Process */}
      <ProcessTimeline 
        title="Implementation Strategy"
        steps={processSteps}
      />

      {/* 5. FAQs */}
      <FaqAccordion faqs={faqs} />

      {/* 6. Semantic Internal Linking */}
      <div className="py-16 bg-[#020817] border-t border-white/10">
        <Container>
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6">Explore Related Services</h4>
          <div className="flex flex-wrap gap-4">
            <Link 
              to={parentServiceLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 transition-colors text-sm font-medium border border-white/5"
            >
              ← Back to {parentServiceName}
            </Link>
            {relatedServices.map((service, idx) => (
              <Link 
                key={idx}
                to={service.link}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-colors text-sm font-medium border border-white/5"
              >
                {service.name} <ArrowRight className="w-4 h-4" />
              </Link>
            ))}
          </div>
        </Container>
      </div>

      {/* 7. CTA */}
      <CtaBanner 
        headline="Ready to Dominate Your Market?"
        subheadline="Let's build a customized system for your business."
      />
    </div>
  );
}
