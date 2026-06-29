import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { process } from '../../data/siteData';
import { cn } from '../../utils/cn';

function ProcessStep({ step, title, description, index, isLast }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="relative flex-1 min-w-0">
      <div className={cn(
        'relative flex flex-col items-center text-center px-4',
        'md:px-6'
      )}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="relative z-10"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/25">
            <span className="text-lg font-heading font-bold text-white">{step}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
          className="mt-5"
        >
          <h3 className="text-base font-heading font-bold text-white mb-2">{title}</h3>
          <p className="text-sm text-white/50 leading-relaxed max-w-[200px] mx-auto">
            {description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function TimelineLine({ totalSteps }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div
      ref={ref}
      className="absolute top-8 left-[calc(50%-1px)] md:left-0 md:right-0 md:top-8 md:h-0.5 z-0"
    >
      <div className="relative h-full w-0.5 md:w-full md:h-0.5 bg-white/5">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={isInView ? { scaleY: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute top-0 left-0 w-0.5 md:w-full md:h-0.5 origin-top md:origin-left bg-gradient-to-r from-primary via-secondary to-accent"
          style={{ scaleX: 0, scaleY: 1 }}
        />
        {isInView && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute top-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-primary via-secondary to-accent"
          />
        )}
      </div>
    </div>
  );
}

export function OurProcess() {
  return (
    <section className="section-padding relative overflow-hidden" id="process">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="How We Work"
            title="Our Process"
            description="A proven methodology that ensures delivery excellence from discovery to launch and beyond."
            align="center"
          />
        </ScrollReveal>

        <div className="relative mt-20">
          <TimelineLine totalSteps={process.length} />

          <div className="relative grid grid-cols-1 md:grid-cols-9 gap-10 md:gap-0">
            {process.map((item, i) => (
              <ProcessStep
                key={i}
                step={item.step}
                title={item.title}
                description={item.description}
                index={i}
                isLast={i === process.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
