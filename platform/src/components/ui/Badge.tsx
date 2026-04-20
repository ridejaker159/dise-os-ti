import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'brand' | 'gold';
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        {
          'bg-surface-100 text-surface-700 dark:bg-surface-700 dark:text-surface-200': variant === 'default',
          'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400': variant === 'success',
          'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400': variant === 'warning',
          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400': variant === 'danger',
          'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400': variant === 'brand',
          'bg-gold-100 text-gold-700 dark:bg-gold-900/30 dark:text-gold-400': variant === 'gold',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
