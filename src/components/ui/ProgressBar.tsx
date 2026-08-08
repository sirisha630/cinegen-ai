import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  height?: number;
  label?: string;
  children?: ReactNode;
}

export function ProgressBar({
  value,
  max = 100,
  color = 'var(--color-brand-500)',
  height = 8,
  label,
  children,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  return (
    <div className="w-full">
      {(label || children) && (
        <div className="mb-1.5 flex items-center justify-between text-sm">
          {label && <span className="text-base-400">{label}</span>}
          {children}
        </div>
      )}
      <div
        className="w-full overflow-hidden rounded-full bg-base-700/60"
        style={{ height }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
