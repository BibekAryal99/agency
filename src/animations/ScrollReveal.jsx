import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { cn } from '../utils/cn';

export function ScrollReveal({
  children,
  className,
  variants = 'fadeInUp',
  delay = 0,
  duration = 0.6,
  once = true,
  as = 'div',
}) {
  const [ref, isInView] = useInView({ threshold: 0.1, once });

  const variantMap = {
    fadeInUp: { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
    fadeInDown: { hidden: { opacity: 0, y: -40 }, visible: { opacity: 1, y: 0 } },
    fadeInLeft: { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
    fadeInRight: { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
    scaleIn: { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
    fadeIn: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  };

  const animVariants = variantMap[variants] || variantMap.fadeInUp;

  const Component = motion[as] || motion.div;

  return (
    <Component
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: animVariants.hidden,
        visible: {
          ...animVariants.visible,
          transition: { duration, delay, ease: [0.25, 0.46, 0.45, 0.94] },
        },
      }}
      className={cn(className)}
    >
      {children}
    </Component>
  );
}
