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

const problems = [
  "Websites that act like brochures instead of sales funnels",
  "Abysmal loading speeds that cause visitors to bounce instantly",
  "Poor mobile experiences that alienate half your traffic",
  "Messy code architecture that makes SEO impossible",
  "Outdated designs that damage your brand credibility",
  "Hard-to-manage CMS platforms that require a developer for minor text changes"
];

const subservices = [
  {
    title: "Business Websites",
    description: "Enterprise-grade corporate websites built for speed, security, and lead generation.",
    link: "/services/web-design-development/business-websites",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop"
  },
  {
    title: "Landing Pages",
    description: "High-converting, hyper-focused pages designed specifically for paid ad campaigns.",
    link: "/services/web-design-development/landing-pages",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=400&fit=crop"
  },
  {
    title: "E-Commerce Websites",
    description: "Scalable online stores optimized for cart conversions and large inventories.",
    link: "/services/web-design-development/e-commerce-websites",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop"
  },
  {
    title: "Custom Web Applications",
    description: "Bespoke portals, dashboards, and operational tools built from the ground up.",
    link: "/services/web-design-development/custom-web-applications",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=400&fit=crop"
  },
  {
    title: "Conversion-Focused Design",
    description: "UI/UX overhauls driven by user psychology and data, not just aesthetics.",
    link: "/services/web-design-development/conversion-focused-design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=400&fit=crop"
  },
  {
    title: "Speed Optimization",
    description: "Technical refactoring to achieve 90+ Core Web Vitals scores.",
    link: "/services/web-design-development/speed-optimization",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=400&fit=crop"
  }
];

const process = [
  {
    title: "Discovery & Architecture",
    description: "Mapping the user journey, defining the tech stack, and planning the site structure."
  },
  {
    title: "UI/UX Design",
    description: "Creating wireframes and high-fidelity mockups focused on conversion pathways."
  },
  {
    title: "Frontend Development",
    description: "Writing clean, performant code using modern frameworks to bring the designs to life."
  },
  {
    title: "CMS Integration",
    description: "Connecting a headless CMS to allow your marketing team full control over content."
  },
  {
    title: "Quality Assurance",
    description: "Rigorous cross-browser, cross-device, and accessibility testing."
  },
  {
    title: "Launch & Support",
    description: "Smooth deployment, DNS management, and ongoing technical maintenance."
  }
];

const faqs = [
  {
    question: "What tech stack do you use?",
    answer: "We specialize in modern JavaScript frameworks (React, Next.js, Vite) paired with headless CMS solutions for maximum speed, security, and scalability. We choose the right tool for the job, rather than forcing a one-size-fits-all solution."
  },
  {
    question: "How long does a website project take?",
    answer: "A standard corporate website takes 4-8 weeks from discovery to launch. Complex web applications or large e-commerce platforms can take 3-6 months depending on the required integrations."
  },
  {
    question: "Will I be able to update the site myself?",
    answer: "Yes. We implement intuitive Content Management Systems (CMS) that allow your team to easily edit text, add blog posts, and update images without touching a line of code."
  },
  {
    question: "Do you provide hosting?",
    answer: "We deploy our websites on premium, edge-network infrastructure (like Vercel) ensuring global speed and massive scalability. We handle the initial setup and can manage it long-term."
  }
];

export default function WebDesignMaster() {
  return (
    <div className="min-h-screen pt-24 bg-[#020817]">
      <HeroSection 
        headline="High-Performance Websites Engineered to Convert"
        subheadline="We don't just build digital brochures. We engineer fast, secure, and scalable web platforms that turn traffic into revenue."
      />
      
      <TrustSection 
        positioningStatement="Mentor AOD bridges the gap between stunning visual design and hardcore technical performance."
        metrics={[
          { label: "Core Web Vitals", value: "99/100" },
          { label: "Conversion Lift", value: "+45%" },
          { label: "Uptime", value: "99.99%" },
          { label: "Platforms Built", value: "120+" }
        ]}
        industries={["SaaS", "E-Commerce", "B2B Enterprises", "Local Services"]}
      />

      <ProblemGrid problems={problems} />

      <ServiceGrid 
        title="Our Capabilities"
        subtitle="Web Design & Development"
        services={subservices}
      />

      <ProcessTimeline 
        title="Our Development Process"
        steps={process}
      />

      <div className="py-24 bg-white/5 border-y border-white/5">
        <Container>
          <SectionHeading title="Proven Systems" subtitle="Results & Case Studies" centered />
          <div className="mt-16 text-center text-gray-400">
            <p className="max-w-2xl mx-auto mb-8">
              Explore our portfolio of high-speed corporate sites, custom applications, and conversion-optimized landing pages.
            </p>
            <a href="/case-studies" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300">
              View Our Full Portfolio →
            </a>
          </div>
        </Container>
      </div>

      <FaqAccordion faqs={faqs} />

      <CtaBanner 
        headline="Ready for a Website That Actually Works?"
        subheadline="Book a strategy call to discuss your next web project."
      />
    </div>
  );
}
