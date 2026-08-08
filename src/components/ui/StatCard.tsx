import { type LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from './Card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'flat';
  icon: LucideIcon;
  index?: number;
}

const trendConfig = {
  up: { icon: TrendingUp, color: 'text-success-400' },
  down: { icon: TrendingDown, color: 'text-error-400' },
  flat: { icon: Minus, color: 'text-base-400' },
};

export function StatCard({ label, value, change, trend, icon: Icon, index = 0 }: StatCardProps) {
  const TrendIcon = trendConfig[trend].icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Card hover className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-base-800 ring-1 ring-base-700/50">
            <Icon className="h-5 w-5 text-brand-400" />
          </div>
          <div className={cn('flex items-center gap-1 text-xs font-medium', trendConfig[trend].color)}>
            <TrendIcon className="h-3.5 w-3.5" />
            {change}
          </div>
        </div>
        <div className="mt-4">
          <p className="text-3xl font-bold text-white">{value}</p>
          <p className="mt-1 text-sm text-base-400">{label}</p>
        </div>
      </Card>
    </motion.div>
  );
}
