import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, onClick }: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      onClick={onClick}
      className={cn(
        'rounded-2xl border border-base-700/60 bg-base-850/60 backdrop-blur-sm',
        hover && 'cursor-pointer ring-1 ring-base-700/40 hover:ring-brand-500/30 hover:bg-base-800/60',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
