import React from 'react';
import { SubServiceTemplate } from './SubServiceTemplate';

export default function LocalSeo() {
  return (
    <SubServiceTemplate 
      heroHeadline="Local SEO Services for Businesses in Germany"
      heroSubheadline="Capture high-intent searches in your specific region and dominate the local map pack."
      problemIntro="Most local businesses fail to rank because of weak Google Business Profile optimization, poor local domain authority, and inconsistent directory citations across the web."
      features={[
        "Google Business Profile Optimization",
        "Local Citation Building & Cleanup",
        "Localized Keyword Research",
        "Review Generation Strategy",
        "City-Specific Landing Pages",
        "Local Schema Markup Implementation"
      ]}
      benefits={[
        "Significantly higher local map pack visibility",
        "More direct calls from local searchers",
        "Increased foot traffic (if applicable)",
        "Establishment of local trust and authority",
        "Higher quality, geo-targeted leads"
      ]}
      processSteps={[
        {
          title: "Local Audit & Competitor Analysis",
          description: "We analyze your current local footprint and reverse-engineer what top competitors are doing."
        },
        {
          title: "GBP Optimization",
          description: "Completely overhauling your Google Business Profile with correct categories, optimized descriptions, and frequent updates."
        },
        {
          title: "Citation & NAP Alignment",
          description: "Ensuring your Name, Address, and Phone Number (NAP) are exactly consistent across all major German directories."
        },
        {
          title: "Local Content Creation",
          description: "Building dedicated landing pages targeting your specific service areas and local keywords."
        }
      ]}
      faqs={[
        {
          question: "How is Local SEO different from traditional SEO?",
          answer: "Local SEO specifically targets geographic search queries (e.g., 'law firm in Berlin' or 'near me'). It heavily relies on the Google Map Pack and local directory signals, rather than just global website authority."
        },
        {
          question: "How long until we see map pack rankings?",
          answer: "If your Google Business Profile is already established, optimization can yield results in 1-3 months. Brand new profiles or highly competitive markets may take 3-6 months."
        }
      ]}
      parentServiceLink="/services/seo-services"
      parentServiceName="SEO Services"
      relatedServices={[
        { name: "Technical SEO", link: "/services/seo-services/technical-seo" },
        { name: "On-Page SEO", link: "/services/seo-services/on-page-seo" },
        { name: "Web Development", link: "/services/web-design-development" }
      ]}
    />
  );
}
