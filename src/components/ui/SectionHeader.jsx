import { cn } from '../../utils/cn';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  gradient = false,
  decorative = true,
  className,
}) {
  return (
    <div className={cn(
      'max-w-3xl',
      align === 'center' && 'mx-auto text-center',
      align === 'left' && 'text-left',
      className
    )}>
      {decorative && (
        <div className={cn(
          'w-16 h-0.5 rounded-full bg-gradient-to-r from-primary via-secondary to-accent mb-6',
          align === 'center' && 'mx-auto'
        )} />
      )}
      {eyebrow && (
        <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight',
          gradient ? 'text-gradient' : 'text-white'
        )}>
          {title}
        </h2>
      )}
      {description && (
        <p className={cn(
          'mt-5 text-base md:text-lg text-white/60 leading-relaxed max-w-2xl',
          align === 'center' && 'mx-auto'
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
