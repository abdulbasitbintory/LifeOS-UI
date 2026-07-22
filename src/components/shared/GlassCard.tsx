import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: 'cyan' | 'violet' | 'amber' | 'none';
  hover?: boolean;
}

export const GlassCard = React.memo(React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glow = 'none', hover = false, children, ...props }, ref) => {
    const glowClass = glow !== 'none' ? `glow-${glow}` : '';
    return (
      <div
        ref={ref}
        className={cn(
          hover ? 'glass-card-hover' : 'glass-card',
          glowClass,
          'p-6',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
));

GlassCard.displayName = 'GlassCard';
