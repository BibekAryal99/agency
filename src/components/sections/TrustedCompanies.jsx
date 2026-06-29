import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { cn } from '../../utils/cn';

const companies = [
  'TechCorp', 'InnovateCo', 'GlobalSys', 'DataFlow',
  'CloudNine', 'PrimeSoft', 'NexGen', 'QuantumAI',
  'FusionLab', 'VertexInc', 'PulseTech', 'BrightPath',
];

function MarqueeRow({ items, direction = 'left' }) {
  const rowRef = useRef(null);

  return (
    <div className="relative flex overflow-hidden group">
      <motion.div
        ref={rowRef}
        className="flex gap-16 items-center"
        animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...items, ...items].map((name, i) => (
          <div
            key={i}
            className="shrink-0 flex items-center justify-center h-16 px-8"
          >
            <span className="text-xl md:text-2xl font-heading font-bold tracking-tight text-white/10 group-hover:text-white/25 transition-colors duration-500 uppercase">
              {name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function TrustedCompanies() {
  const mid = Math.ceil(companies.length / 2);
  const row1 = companies.slice(0, mid);
  const row2 = companies.slice(mid);

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="mesh-gradient absolute inset-0" />
      <div className="noise absolute inset-0" />

      <div className="relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/40 mb-3">
              Trusted by industry leaders
            </p>
            <div className="w-16 h-0.5 rounded-full bg-gradient-to-r from-primary via-secondary to-accent mx-auto" />
          </div>
        </ScrollReveal>

        <div className="space-y-8">
          <MarqueeRow items={row1} direction="left" />
          <MarqueeRow items={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
