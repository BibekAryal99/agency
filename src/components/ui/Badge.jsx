import { cn } from '../../utils/cn';

const badgeVariants = {
  default: 'bg-white/5 text-white/70 border border-white/10',
  primary: 'bg-primary/10 text-primary border border-primary/20',
  secondary: 'bg-secondary/10 text-secondary border border-secondary/20',
  accent: 'bg-accent/10 text-accent border border-accent/20',
  outline: 'border border-white/20 text-white/60',
};

const badgeSizes = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

const dotColors = {
  default: 'bg-white/40',
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
  outline: 'bg-white/30',
};

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className,
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium rounded-full transition-colors duration-200',
        badgeVariants[variant],
        badgeSizes[size],
        className
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />
      )}
      {children}
    </span>
  );
}
