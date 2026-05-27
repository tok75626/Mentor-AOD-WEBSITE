import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Database, Monitor, Smartphone, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function WebDevelopment() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <Container>
        <SectionHeading 
          title="Enterprise Web Architecture" 
          subtitle="High-performance digital platforms built on robust enterprise architecture."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <Card className="border-l-4 border-l-accent">
            <Database className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Business Websites & Landing Pages</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Conversion-focused web properties designed specifically for B2B lead generation and operational credibility. Every page is structured for maximum user clarity and enterprise-grade aesthetics.
            </p>
          </Card>
          
          <Card className="border-l-4 border-l-accent">
            <Monitor className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">WordPress Enterprise Development</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Highly secure, headless, or custom-themed WordPress installations. We eliminate plugin bloat, ensure rigorous security protocols, and build tailored administrative dashboards for your operational teams.
            </p>
          </Card>
          
          <Card className="border-l-4 border-l-accent">
            <Zap className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Speed Optimization Systems</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Meticulous frontend engineering to achieve near-perfect Lighthouse scores. We implement advanced caching, CDN routing, asset minification, and optimized server configurations for instant load times.
            </p>
          </Card>
          
          <Card className="border-l-4 border-l-accent">
            <Smartphone className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">UI/UX Systems & Mobile Architecture</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Responsive frameworks ensuring flawless operational capability across all devices. We build accessible, intuitive user interfaces that adhere to modern enterprise design systems.
            </p>
          </Card>
        </div>

        {/* Infrastructure Framework */}
        <div className="mt-20">
          <SectionHeading 
            title="System Infrastructure Framework" 
            subtitle="Decoupled architectures for unconstrained scaling."
          />
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-navy-900 mb-2">Headless Architecture</h4>
              <p className="text-sm text-navy-700 leading-relaxed mb-4">We separate the frontend UI from the backend data layer using APIs, enabling multi-channel delivery and extreme rendering speeds.</p>
              
              <h4 className="font-bold text-navy-900 mb-2">Microservices Integration</h4>
              <p className="text-sm text-navy-700 leading-relaxed">Replacing monolithic legacy systems with modular microservices, ensuring independent scaling of high-traffic features.</p>
            </div>
            <div>
              <h4 className="font-bold text-navy-900 mb-2">Edge Computing Deployment</h4>
              <p className="text-sm text-navy-700 leading-relaxed mb-4">Utilizing global CDN edge nodes to serve dynamic applications closer to your users, reducing latency to near-zero.</p>
              
              <h4 className="font-bold text-navy-900 mb-2">Automated CI/CD</h4>
              <p className="text-sm text-navy-700 leading-relaxed">Continuous Integration and Deployment pipelines using GitHub Actions to ensure fast, reliable, and error-free code releases.</p>
            </div>
          </div>
        </div>

        {/* Security Protocols */}
        <div className="mt-20">
          <SectionHeading 
            title="Enterprise Security Protocols" 
            subtitle="Defensive engineering for mission-critical applications."
          />
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Card className="p-6 border-l-4 border-l-navy-900">
              <h4 className="text-sm font-bold text-navy-900 mb-2">WAF & DDoS Mitigation</h4>
              <p className="text-xs text-navy-600">Enterprise-grade firewall implementation deflecting Layer 7 attacks and neutralizing volumetric threat vectors.</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-navy-900">
              <h4 className="text-sm font-bold text-navy-900 mb-2">Zero-Trust Authentication</h4>
              <p className="text-xs text-navy-600">Role-based access control (RBAC), multi-factor authentication (MFA), and secure session management via OAuth2 / JWT.</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-navy-900">
              <h4 className="text-sm font-bold text-navy-900 mb-2">Automated Penetration</h4>
              <p className="text-xs text-navy-600">Scheduled vulnerability scanning dependencies and AST protocols before any deployment reaches production.</p>
            </Card>
          </div>
        </div>

        <div className="text-center mt-24">
          <Link to="/contact">
            <Button size="lg">Discuss Your Web Architecture Project</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
