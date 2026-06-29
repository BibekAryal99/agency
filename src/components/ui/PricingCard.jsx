import { motion } from 'framer-motion';
import { FaCheck } from 'react-icons/fa6';
import { cn } from '../../utils/cn';
import { Button } from './Button';

export function PricingCard({
  plan,
  price,
  period = 'month',
  description,
  features = [],
  ctaText = 'Get Started',
  onCtaClick,
  popular = false,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className={cn('group relative', className)}
    >
      <div className={cn(
        'relative h-full p-8 rounded-2xl glass transition-all duration-300',
        'flex flex-col',
        popular && 'glass-hover'
      )}>
        {popular && (
          <div className="absolute inset-0 rounded-2xl gradient-border pointer-events-none" />
        )}

        {popular && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-gradient-to-r from-primary to-secondary text-white">
            Most Popular
          </span>
        )}

        <div className="relative z-10 flex flex-col h-full">
          <div className="mb-6">
            <h3 className="text-xl font-heading font-bold text-white mb-2">{plan}</h3>
            {description && (
              <p className="text-sm text-white/50">{description}</p>
            )}
          </div>

          <div className="mb-8">
            <div className="flex items-baseline gap-1">
              <span className="text-sm text-white/40 font-medium">$</span>
              <span className="text-5xl font-heading font-bold text-white">{price}</span>
              <span className="text-sm text-white/40 font-medium">/{period}</span>
            </div>
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <FaCheck className="w-3 h-3 text-primary" />
                </span>
                <span className="text-sm text-white/60">{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            variant={popular ? 'primary' : 'outline'}
            size="lg"
            gradient={popular}
            className="w-full"
            onClick={onCtaClick}
            magnetic
          >
            {ctaText}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
