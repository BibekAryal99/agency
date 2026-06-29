import { useState, useEffect, useRef } from 'react';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { stats } from '../../data/siteData';

function AnimatedCounter({ value }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  const numeric = parseInt(value.replace(/[^0-9]/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    const el = ref.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 2000;
    const steps = 60;
    const increment = numeric / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numeric) {
        setCount(numeric);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [hasAnimated, numeric]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="mesh-gradient absolute inset-0" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="relative inline-flex">
                  <span className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="absolute -top-2 -right-4 w-3 h-3 rounded-full bg-primary animate-pulse" />
                </div>
                <p className="mt-3 text-sm md:text-base font-medium text-white/40 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
