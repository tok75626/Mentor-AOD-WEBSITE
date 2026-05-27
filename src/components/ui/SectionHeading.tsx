import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  centered?: boolean;
  className?: string;
}

export function SectionHeading({ title, subtitle, align = 'center', centered, className }: SectionHeadingProps) {
  const finalAlign = centered ? 'center' : align;
  return (
    <div className={cn('mb-16', finalAlign === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 gradient-text">{title}</h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
