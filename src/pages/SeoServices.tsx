import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { BarChart3, Search, LayoutTemplate, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function SeoServices() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <Container>
        <SectionHeading 
          title="Engineered SEO Systems" 
          subtitle="Data-driven search engine optimization structured to capture high-intent enterprise traffic."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <Card className="border-t-4 border-t-accent">
            <Search className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Technical SEO Infrastructure</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              We audit and rebuild the foundational code structure of your website. This includes optimizing crawl budgets, fixing architecture flaws, implementing advanced schema markup, and achieving Core Web Vitals compliance for maximum indexability.
            </p>
          </Card>
          
          <Card className="border-t-4 border-t-accent">
            <MapPin className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Local Enterprise SEO</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              For businesses with physical operations across Germany (clinics, law firms, real estate). We deploy localized architecture, map pack optimization, and local entity development to ensure regional market dominance.
            </p>
          </Card>
          
          <Card className="border-t-4 border-t-accent">
            <LayoutTemplate className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Content Architecture (AEO & GEO)</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Designing content silos that satisfy Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO). We structure data specifically to feed AI models and conversational search interfaces alongside traditional Google search.
            </p>
          </Card>
          
          <Card className="border-t-4 border-t-accent">
            <BarChart3 className="w-8 h-8 text-accent mb-4" />
            <h3 className="text-xl font-bold text-navy-900 mb-3">Competitor Intelligence</h3>
            <p className="text-sm text-navy-700 leading-relaxed">
              Reverse-engineering competitor SEO strategies. We identify keyword gaps, backlink architecture, and content deficiencies in your rivals to systematically capture their market share.
            </p>
          </Card>
        </div>

        {/* Technical Architecture */}
        <div className="mt-20">
          <SectionHeading 
            title="Technical SEO Architecture" 
            subtitle="Deep infrastructural optimization for maximum crawlability."
          />
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-navy-900 mb-2">Core Web Vitals Engineering</h4>
              <p className="text-sm text-navy-700 leading-relaxed mb-4">We optimize LCP, FID, and CLS scores at the server and client rendering levels, ensuring your infrastructure passes all Google threshold requirements.</p>
              
              <h4 className="font-bold text-navy-900 mb-2">Dynamic Schema Markup</h4>
              <p className="text-sm text-navy-700 leading-relaxed">Implementation of advanced JSON-LD structured data arrays connected directly to your databases for automated entity indexing.</p>
            </div>
            <div>
              <h4 className="font-bold text-navy-900 mb-2">Server-Log Analysis</h4>
              <p className="text-sm text-navy-700 leading-relaxed mb-4">Diagnostic reviews of server logs to identify crawl-budget waste and eliminate spider traps within complex enterprise sites.</p>
              
              <h4 className="font-bold text-navy-900 mb-2">Semantic Content Clustering</h4>
              <p className="text-sm text-navy-700 leading-relaxed">Algorithmically defined topical silos designed to establish absolute domain authority in specific B2B niches.</p>
            </div>
          </div>
        </div>

        {/* Performance SLAs */}
        <div className="mt-20">
          <SectionHeading 
            title="Performance SLAs" 
            subtitle="Guaranteed monitoring and indexation standards."
          />
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Card className="text-center p-6 border-t-4 border-t-accent">
              <h4 className="text-lg font-bold text-navy-900 mb-2">99.9% Audit Pass Rate</h4>
              <p className="text-xs text-navy-600">Guaranteed resolution of all critical technical SEO errors.</p>
            </Card>
            <Card className="text-center p-6 border-t-4 border-t-accent">
              <h4 className="text-lg font-bold text-navy-900 mb-2">24/7 Rank Tracking</h4>
              <p className="text-xs text-navy-600">Continuous enterprise-scale keyword monitoring algorithms.</p>
            </Card>
            <Card className="text-center p-6 border-t-4 border-t-accent">
              <h4 className="text-lg font-bold text-navy-900 mb-2">Monthly Strategy Align</h4>
              <p className="text-xs text-navy-600">Dedicated operational reviews with your internal stakeholders.</p>
            </Card>
          </div>
        </div>

        <div className="text-center mt-24">
          <Link to="/contact">
            <Button size="lg">Request an SEO Infrastructure Audit</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
