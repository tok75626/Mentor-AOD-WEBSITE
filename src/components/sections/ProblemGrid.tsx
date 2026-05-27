import React from 'react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { XCircle } from 'lucide-react';

interface ProblemGridProps {
  problems: string[];
}

export function ProblemGrid({ problems }: ProblemGridProps) {
  return (
    <div className="py-24 bg-[#020817]">
      <Container>
        <SectionHeading title="The Challenges" subtitle="Problems We Solve" centered />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((problem, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-6 bg-red-500/5 border border-red-500/10 rounded-xl"
            >
              <XCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
              <p className="text-gray-300 font-medium">{problem}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
