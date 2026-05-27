import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Workflow, Settings2, MessageSquare, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function AiAutomation() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <Container>
        <SectionHeading 
          title="AI Automation & Workflows" 
          subtitle="Intelligent workflow engineering and AI agents to streamline operations and eliminate manual processes."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <Card className="border-t-4 border-t-accent">
            <Settings2 className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">CRM & Operational Automation</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              We interconnect fragmented software stacks into cohesive, unified systems. By mapping data flow across your CRM, ERP, and operational tools, we build automated triggers that eliminate manual data entry and human error.
            </p>
          </Card>
          
          <Card className="border-t-4 border-t-accent">
            <MessageSquare className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Conversational AI Agents</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Deploying logic-bound AI chatbots and WhatsApp automation systems. These are not simple auto-responders, but complex routing systems capable of pre-qualifying leads, handling tier-1 support queries, and scheduling appointments 24/7.
            </p>
          </Card>
          
          <Card className="border-t-4 border-t-accent">
            <Workflow className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Workflow Systems Engineering</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Complete process re-engineering. We analyze your internal standard operating procedures and build custom digital pipelines using tools like Make or Zapier to automate document generation, invoicing, and cross-departmental notifications.
            </p>
          </Card>
          
          <Card className="border-t-4 border-t-accent">
            <Briefcase className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Automated Lead Management</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Building intelligent funnels that ingest leads from multiple sources, enrich the lead data automatically, score the potential value, and route the highly qualified prospects directly to your sales team's calendar.
            </p>
          </Card>
        </div>

        {/* Agent Protocols */}
        <div className="mt-20">
          <SectionHeading 
            title="Agent Communication Protocols" 
            subtitle="Multi-agent orchestration for complex business reasoning."
          />
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-navy-900 mb-2">Hierarchical Agent Architecture</h4>
              <p className="text-sm text-navy-700 leading-relaxed mb-4">We deploy "Manager" agents that delegate tasks to specialized "Worker" agents (e.g., Data Extraction, Customer Support), enabling complex reasoning chains without human intervention.</p>
              
              <h4 className="font-bold text-navy-900 mb-2">Contextual Memory Systems</h4>
              <p className="text-sm text-navy-700 leading-relaxed">Integration of Vector Databases (Pinecone/Weaviate) allowing agents to maintain long-term memory and reference specific historical client interactions.</p>
            </div>
            <div>
              <h4 className="font-bold text-navy-900 mb-2">Deterministic Guardrails</h4>
              <p className="text-sm text-navy-700 leading-relaxed mb-4">Strict logic boundaries preventing LLM hallucinations. Our agents only operate within approved enterprise datasets and execute actions requiring explicit human-in-the-loop validation where necessary.</p>
              
              <h4 className="font-bold text-navy-900 mb-2">Omnichannel API Hooks</h4>
              <p className="text-sm text-navy-700 leading-relaxed">Seamlessly routing agent outputs directly into Slack, Salesforce, SAP, or proprietary internal dashboards.</p>
            </div>
          </div>
        </div>

        {/* Data Processing Systems */}
        <div className="mt-20">
          <SectionHeading 
            title="Data Processing & Security Systems" 
            subtitle="How we handle your sensitive operational data."
          />
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Card className="text-center p-6 border-t-4 border-t-accent">
              <h4 className="text-lg font-bold text-navy-900 mb-2">On-Premise LLM Deployment</h4>
              <p className="text-xs text-navy-600">For high-security clients, we deploy open-source models (Llama 3, Mistral) on local secure clusters. Zero data leaves your servers.</p>
            </Card>
            <Card className="text-center p-6 border-t-4 border-t-accent">
              <h4 className="text-lg font-bold text-navy-900 mb-2">PII Anonymization</h4>
              <p className="text-xs text-navy-600">Automated scrubbing of Personally Identifiable Information before data is sent to any external processing APIs.</p>
            </Card>
            <Card className="text-center p-6 border-t-4 border-t-accent">
              <h4 className="text-lg font-bold text-navy-900 mb-2">SOC2 Compliance Ready</h4>
              <p className="text-xs text-navy-600">Our automation pipelines are engineered to meet the strictest enterprise auditing standards and logging requirements.</p>
            </Card>
          </div>
        </div>

        <div className="text-center mt-24">
          <Link to="/contact">
            <Button size="lg">Map Your Automation Strategy</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
