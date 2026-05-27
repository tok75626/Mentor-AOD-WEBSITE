import { forwardRef, useState } from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', onClick, ...props }, ref) => {
    const [clicked, setClicked] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setClicked(true);
      setTimeout(() => setClicked(false), 650);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        onClick={handleClick}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-semibold transition-all duration-300 focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
          {
            'bg-cyan-500 text-white hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.7)]': variant === 'primary' && !clicked,
            'bg-navy-900 text-white hover:bg-navy-800 border border-white/10': variant === 'secondary' && !clicked,
            'border border-cyan-500/40 bg-transparent text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400': variant === 'outline' && !clicked,
            'bg-transparent text-gray-300 hover:bg-white/5 hover:text-white': variant === 'ghost' && !clicked,
            'h-9 px-4 text-sm': size === 'sm',
            'h-11 px-6 text-base': size === 'md',
            'h-14 px-8 text-lg': size === 'lg',
          },
          clicked && 'bg-purple-600 shadow-[0_0_30px_rgba(139,92,246,0.8)] scale-95 border-purple-500',
          className
        )}
        style={clicked ? { background: 'linear-gradient(135deg, #8b5cf6, #ec4899)', boxShadow: '0 0 30px rgba(139,92,246,0.8)' } : undefined}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
