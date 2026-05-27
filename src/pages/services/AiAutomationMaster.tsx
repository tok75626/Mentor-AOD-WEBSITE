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
  "Manual, repetitive processes destroying team efficiency",
  "Lost leads due to slow response times",
  "High operational costs for basic customer support",
  "Disjointed software that requires manual data entry",
  "Inability to scale without hiring more staff",
  "Human error in scheduling and administrative tasks"
];

const subservices = [
  {
    title: "AI Agents",
    description: "Deploy autonomous AI agents that handle complex tasks, research, and data processing.",
    link: "/services/ai-automation/ai-agents",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&h=400&fit=crop"
  },
  {
    title: "CRM Automation",
    description: "Seamlessly connect your CRM to trigger actions, follow-ups, and data syncing automatically.",
    link: "/services/ai-automation/crm-automation",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop"
  },
  {
    title: "Lead Generation Systems",
    description: "Automate outbound outreach, qualification, and routing of new prospects.",
    link: "/services/ai-automation/lead-generation-systems",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop"
  },
  {
    title: "Workflow Automation",
    description: "Connect disparate apps (via Zapier/Make) to eliminate manual data entry entirely.",
    link: "/services/ai-automation/workflow-automation",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=400&fit=crop"
  },
  {
    title: "Chatbot Development",
    description: "Intelligent, context-aware chatbots that actually solve user problems, not just deflect them.",
    link: "/services/ai-automation/chatbot-development",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=400&h=400&fit=crop"
  },
  {
    title: "Appointment Booking",
    description: "End-to-end automated scheduling, reminders, and calendar management.",
    link: "/services/ai-automation/appointment-booking-automation",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&h=400&fit=crop"
  }
];

const process = [
  {
    title: "Operational Audit",
    description: "We map out your current workflows to identify the exact bottlenecks costing you time and money."
  },
  {
    title: "Solution Architecture",
    description: "Designing the logic, tool stack, and data flow required for the automated system."
  },
  {
    title: "System Development",
    description: "Building the integrations, training the AI models, and configuring the automation logic."
  },
  {
    title: "Testing & Refinement",
    description: "Rigorous quality assurance to ensure edge cases are handled before deployment."
  },
  {
    title: "Deployment & Training",
    description: "Rolling out the system to your team and providing standard operating procedures (SOPs)."
  },
  {
    title: "Ongoing Maintenance",
    description: "Monitoring APIs, updating logic, and expanding capabilities as your business grows."
  }
];

const faqs = [
  {
    question: "Do I need technical knowledge to use these systems?",
    answer: "No. We build these systems to operate seamlessly in the background. We provide you with simple dashboards and clear SOPs for daily operation."
  },
  {
    question: "What software can you integrate with?",
    answer: "We can integrate with virtually any modern software that has an API, including Salesforce, HubSpot, GoHighLevel, Slack, Google Workspace, and thousands more."
  },
  {
    question: "Is AI safe for handling my customer data?",
    answer: "Security is paramount. We use enterprise-grade LLM deployments with strict data privacy controls ensuring your proprietary data is never used to train public models."
  },
  {
    question: "How much time will this actually save my team?",
    answer: "While it varies by use case, our automated workflows typically eliminate 15-30 hours of manual administrative work per employee, per month."
  }
];

export default function AiAutomationMaster() {
  return (
    <div className="min-h-screen pt-24 bg-[#020817]">
      <HeroSection 
        headline="AI Automation Systems That Eliminate Manual Work"
        subheadline="We engineer intelligent workflows and autonomous agents to scale your operations without scaling your headcount."
      />
      
      <TrustSection 
        positioningStatement="Mentor AOD transforms legacy operations into lean, automated powerhouses for forward-thinking enterprises."
        metrics={[
          { label: "Hours Saved", value: "10k+" },
          { label: "Error Reduction", value: "99%" },
          { label: "Systems Deployed", value: "85+" },
          { label: "API Integrations", value: "200+" }
        ]}
        industries={["Healthcare", "Real Estate", "Financial Services", "E-Commerce", "SaaS"]}
      />

      <ProblemGrid problems={problems} />

      <ServiceGrid 
        title="Our Capabilities"
        subtitle="AI Automation Services"
        services={subservices}
      />

      <ProcessTimeline 
        title="Our Automation Process"
        steps={process}
      />

      <div className="py-24 bg-white/5 border-y border-white/5">
        <Container>
          <SectionHeading title="Proven Systems" subtitle="Results & Case Studies" centered />
          <div className="mt-16 text-center text-gray-400">
            <p className="max-w-2xl mx-auto mb-8">
              Review our infrastructure builds, custom API connectors, and autonomous agent deployments.
            </p>
            <a href="/case-studies" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:text-cyan-300">
              View Our Full Portfolio →
            </a>
          </div>
        </Container>
      </div>

      <FaqAccordion faqs={faqs} />

      <CtaBanner 
        headline="Stop Wasting Time on Manual Tasks"
        subheadline="Book a strategy call to map out exactly where AI can streamline your business."
      />
    </div>
  );
}
