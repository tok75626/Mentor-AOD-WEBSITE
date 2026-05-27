import React from 'react';
import { HeroSection } from '../../components/sections/HeroSection';
import { TrustSection } from '../../components/sections/TrustSection';
import { ProblemGrid } from '../../components/sections/ProblemGrid';
import { ServiceGrid } from '../../components/sections/ServiceGrid';
import { ProcessTimeline } from '../../components/sections/ProcessTimeline';
import { FaqAccordion } from '../../components/sections/FaqAccordion';
import { CtaBanner } from '../../components/sections/CtaBanner';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/SectionHeading';

const seoProblems = [
  "Low organic visibility compared to competitors",
  "Poor Google rankings for high-intent keywords",
  "Weak website conversions despite decent traffic",
  "Slow website performance costing you leads",
  "Wasted budget on ineffective SEO tactics",
  "Lack of predictable, inbound lead flow"
];

const seoSubservices = [
    {
      title: "Local SEO",
      description: "Dominate local map packs and capture high-intent searches in your region.",
      link: "/services/seo-services/local-seo",
      image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=400&h=400&fit=crop"
    },
    {
      title: "Technical SEO",
      description: "Fix crawl errors, speed issues, and architecture problems holding you back.",
      link: "/services/seo-services/technical-seo",
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=400&fit=crop"
    },
    {
      title: "On-Page SEO",
      description: "Optimize content and structure for maximum relevance and conversion.",
      link: "/services/seo-services/on-page-seo",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=400&fit=crop"
    },
    {
      title: "International SEO",
      description: "Expand your reach globally with proper hreflang and localized strategies.",
      link: "/services/seo-services/international-seo",
      image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=400&h=400&fit=crop"
    },
    {
      title: "E-Commerce SEO",
      description: "Scale organic revenue for large category and product architectures.",
      link: "/services/seo-services/e-commerce-seo",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop"
    },
    {
      title: "SEO Audits",
      description: "Deep dive forensic analysis to identify exact blockers to your growth.",
      link: "/services/seo-services/seo-audits",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop"
    }
];

const seoProcess = [
  {
    title: "Audit & Research",
    description: "Deep technical, content, and competitor analysis to find quick wins and long-term gaps."
  },
  {
    title: "Strategy Development",
    description: "Creating a customized blueprint aligned with your business objectives and revenue goals."
  },
  {
    title: "Technical Optimization",
    description: "Fixing foundation issues—speed, core web vitals, indexability, and architecture."
  },
  {
    title: "Content & Authority Building",
    description: "Creating entity-optimized content and acquiring high-trust industry backlinks."
  },
  {
    title: "Tracking & Reporting",
    description: "Setting up precise conversion tracking and delivering transparent monthly reports."
  },
  {
    title: "Scaling",
    description: "Iterative improvements, expanding into new keyword clusters, and maximizing ROI."
  }
];

const seoFaqs = [
  {
    question: "How long does SEO take to show results?",
    answer: "Generally, noticeable improvements begin at 3-6 months. However, the timeline depends heavily on your current website authority, the competitiveness of your industry, and the exact strategies deployed."
  },
  {
    question: "Do you work with German businesses?",
    answer: "Yes. We specialize in the DACH region, understanding local search nuances, language specifics, and exactly what the B2B German market requires for trust and conversion."
  },
  {
    question: "What industries do you specialize in?",
    answer: "We focus on complex, high-ticket B2B industries including Healthcare, Real Estate, SaaS, Manufacturing, and Corporate Law."
  },
  {
    question: "Is SEO better than paid ads?",
    answer: "SEO provides scalable, long-term ROI and compound growth. Paid ads (PPC) offer immediate traffic but stop the second you stop paying. A healthy strategy often incorporates both."
  },
  {
    question: "Do you provide monthly reporting?",
    answer: "Absolutely. We provide transparent, no-fluff reporting that focuses on business metrics (leads, conversions) rather than vanity metrics."
  }
];

export default function SeoServicesMaster() {
  return (
    <div className="min-h-screen pt-24 bg-[#020817]">
      <HeroSection 
        headline="Germany-Focused SEO Services That Drive Qualified Leads"
        subheadline="We build scalable SEO systems designed for rankings, authority, and long-term revenue growth."
      />
      
      <TrustSection 
        positioningStatement="Mentor AOD helps businesses scale through search visibility, conversion-focused websites, and AI-powered operational systems."
        metrics={[
          { label: "Client Retention", value: "98%" },
          { label: "Avg ROI", value: "315%" },
          { label: "Systems Built", value: "150+" },
          { label: "DACH Focus", value: "100%" }
        ]}
        industries={["SaaS", "Healthcare", "Real Estate", "Law Firms", "B2B Tech"]}
      />

      <ProblemGrid problems={seoProblems} />

      <ServiceGrid 
        title="Our Expertise"
        subtitle="Our SEO Services"
        services={seoSubservices}
      />

      <ProcessTimeline 
        title="Our SEO Process"
        steps={seoProcess}
      />

      {/* SECTION 6: RESULTS / CASE STUDIES */}
      <div className="py-24 bg-white/5 border-y border-white/5">
        <Container>
          <SectionHeading title="Proven Systems" subtitle="Results & Case Studies" centered />
          <div className="mt-16 text-center text-gray-400">
            <p className="max-w-2xl mx-auto mb-8">
              We leverage proprietary systems and deep technical expertise to deliver consistent growth. 
              Review our specific internal builds and client demonstrations.
            </p>
            <a href="/case-studies" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300">
              View Our Full Portfolio →
            </a>
          </div>
        </Container>
      </div>

      <FaqAccordion faqs={seoFaqs} />

      <CtaBanner 
        headline="Ready to Scale Your Business With SEO?"
        subheadline="Book a strategy call and discover growth opportunities for your business."
      />
    </div>
  );
}
