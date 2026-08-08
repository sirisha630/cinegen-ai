import { cn } from '@/lib/utils';

type BadgeVariant = 'brand' | 'accent' | 'gold' | 'success' | 'warning' | 'error' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  brand: 'bg-brand-500/15 text-brand-300 ring-brand-500/30',
  accent: 'bg-accent-500/15 text-accent-400 ring-accent-500/30',
  gold: 'bg-gold-400/15 text-gold-300 ring-gold-400/30',
  success: 'bg-success-500/15 text-success-400 ring-success-500/30',
  warning: 'bg-warning-500/15 text-warning-400 ring-warning-500/30',
  error: 'bg-error-500/15 text-error-400 ring-error-500/30',
  neutral: 'bg-base-700/50 text-base-300 ring-base-600/50',
};

export function Badge({ variant = 'neutral', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
