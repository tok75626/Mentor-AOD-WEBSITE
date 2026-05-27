import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

interface TrustSectionProps {
  positioningStatement: string;
  metrics: { label: string; value: string }[];
  industries: string[];
}

export function TrustSection({ positioningStatement, metrics, industries }: TrustSectionProps) {
  return (
    <div className="py-24 bg-white/5 border-y border-white/5">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading title="Trusted Partner" subtitle="Why Mentor AOD" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-snug">
              {positioningStatement}
            </h2>
            <div className="flex flex-wrap gap-2 mt-8">
              {industries.map((industry, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-white/10 text-gray-300 text-sm font-medium rounded-full border border-white/10"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#020817] border border-white/10 rounded-2xl text-center"
              >
                <div className="text-4xl font-black text-cyan-400 mb-2">{metric.value}</div>
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
