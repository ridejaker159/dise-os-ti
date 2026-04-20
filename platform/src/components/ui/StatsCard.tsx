import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export default function StatsCard({ title, value, icon: Icon, change, trend, className }: StatsCardProps) {
  return (
    <div className={cn('rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-surface-500 dark:text-surface-400">{title}</p>
          <p className="mt-1 text-2xl font-bold text-surface-900 dark:text-white">{value}</p>
        </div>
        <div className="rounded-lg bg-brand-50 p-2.5 dark:bg-brand-900/20">
          <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
        </div>
      </div>
      {change && (
        <div className="mt-3 flex items-center gap-1.5">
          <span
            className={cn('text-xs font-medium', {
              'text-green-600': trend === 'up',
              'text-red-600': trend === 'down',
              'text-surface-500': trend === 'neutral',
            })}
          >
            {change}
          </span>
        </div>
      )}
    </div>
  );
}
