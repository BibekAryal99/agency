import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { cn } from '../utils/cn';

export function TextReveal({ children, className, delay = 0, as = 'p' }) {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const MotionComponent = motion[as] || motion.p;

  return (
    <div ref={ref} className="overflow-hidden">
      <MotionComponent
        initial={{ y: '100%', opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(className)}
      >
        {children}
      </MotionComponent>
    </div>
  );
}

export function CharReveal({ text, className, delay = 0 }) {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap', className)}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: 40, opacity: 0, rotateX: 90 }}
          animate={isInView ? { y: 0, opacity: 1, rotateX: 0 } : {}}
          transition={{ duration: 0.4, delay: delay + i * 0.03, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}
