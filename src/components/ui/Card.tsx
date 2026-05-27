import { cn } from '@/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  glow?: boolean;
}

export function Card({ children, className, hoverable = true, glow = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-white/8 bg-white/3 backdrop-blur-sm p-6',
        hoverable && 'transition-all duration-400 hover:border-cyan-500/30 hover:bg-white/5',
        glow && 'shadow-[0_0_30px_rgba(6,182,212,0.1)]',
        'card-3d',
        className
      )}
      style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      {children}
    </div>
  );
}
