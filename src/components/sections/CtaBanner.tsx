import React from 'react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

interface CtaBannerProps {
  headline: string;
  subheadline: string;
  ctaText?: string;
  ctaLink?: string;
}

export function CtaBanner({
  headline,
  subheadline,
  ctaText = 'Book Strategy Call',
  ctaLink = '/contact'
}: CtaBannerProps) {
  return (
    <div className="py-24">
      <Container>
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-900/40 to-violet-900/40 border border-white/10 p-12 md:p-20 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
              {headline}
            </h2>
            <p className="text-lg text-gray-300 mb-10">
              {subheadline}
            </p>
            <Link to={ctaLink}>
              <Button size="lg" className="h-14 px-8 text-base shadow-[0_0_40px_8px_rgba(6,182,212,0.3)]">
                {ctaText}
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
