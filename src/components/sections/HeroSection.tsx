import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export function HeroSection({
  headline,
  subheadline,
  primaryCtaText = 'Book Strategy Call',
  primaryCtaLink = '/contact',
  secondaryCtaText = 'View Case Studies',
  secondaryCtaLink = '/case-studies',
}: HeroSectionProps) {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#020817]">
      <Container>
        <div className="max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight mb-6 leading-[1.1]">
            {headline}
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            {subheadline}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to={primaryCtaLink}>
              <Button size="lg" className="h-14 px-8 text-base shadow-[0_0_40px_8px_rgba(6,182,212,0.2)]">
                {primaryCtaText}
              </Button>
            </Link>
            {secondaryCtaText && secondaryCtaLink && (
              <Link to={secondaryCtaLink}>
                <Button size="lg" variant="outline" className="h-14 px-8 text-base">
                  {secondaryCtaText}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
