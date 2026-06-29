import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa6';
import { cn } from '../../utils/cn';
import { CharReveal } from '../animations/TextReveal';
import { Button } from '../ui/Button';

const stats = [
  { value: '500+', label: 'Projects Delivered' },
  { value: '200+', label: 'Happy Clients' },
  { value: '15+', label: 'Years Experience' },
  { value: '50+', label: 'Awards Won' },
];

function useRandomPositions(count, min, max) {
  return useMemo(() => {
    return Array.from({ length: count }, () => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * (max - min) + min,
      delay: Math.random() * 3,
      duration: Math.random() * 3 + 4,
      x: (Math.random() - 0.5) * 100,
      y: (Math.random() - 0.5) * 100,
    }));
  }, [count, min, max]);
}

function FloatingShape({ className, style, delay, duration, x, y }) {
  return (
    <motion.div
      className={cn('absolute rounded-2xl opacity-20', className)}
      style={style}
      animate={{
        x: [0, x, 0],
        y: [0, y, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'linear',
        delay,
      }}
    />
  );
}

function Particle({ style, delay, duration }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-white/20"
      style={style}
      animate={{
        opacity: [0, 0.8, 0],
        scale: [0, 1.5, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  );
}

function StatsRow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
    >
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <span className="block text-2xl md:text-3xl font-bold font-heading text-gradient">
            {stat.value}
          </span>
          <span className="text-xs md:text-sm text-white/50 mt-0.5 block">
            {stat.label}
          </span>
        </div>
      ))}
    </motion.div>
  );
}

export function Hero() {
  const shapes = useRandomPositions(5, 40, 100);
  const particles = useRandomPositions(30, 2, 4);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 noise" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {shapes.map((shape, i) => (
          <FloatingShape
            key={`shape-${i}`}
            className="bg-gradient-to-br from-primary/30 to-secondary/30 border border-white/10"
            style={{
              top: shape.top,
              left: shape.left,
              width: shape.size,
              height: shape.size,
            }}
            delay={shape.delay}
            duration={shape.duration}
            x={shape.x}
            y={shape.y}
          />
        ))}

        {particles.map((p, i) => (
          <Particle
            key={`particle-${i}`}
            style={{
              top: p.top,
              left: p.left,
            }}
            delay={p.delay}
            duration={p.duration}
          />
        ))}
      </div>

      <div className="relative z-10 container-premium px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium text-white/70 tracking-wide">
            Trusted by 200+ companies worldwide
          </span>
        </motion.div>

        <h1 className="max-w-5xl mx-auto text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold leading-[1.05] mb-6 text-white">
          <CharReveal text="We Craft Digital" delay={0.3} />
          <br />
          <span className="text-gradient">
            <CharReveal text="Experiences That" delay={0.6} />
            <br />
            <CharReveal text="Define Your Brand" delay={0.9} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-2xl mx-auto text-base md:text-lg text-white/50 leading-relaxed mb-10"
        >
          We partner with ambitious brands to create extraordinary digital
          products that captivate audiences, drive growth, and stand the test
          of time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            as={Link}
            to="/contact"
            variant="primary"
            size="lg"
            gradient
          >
            Start Your Project
          </Button>
          <Button
            as={Link}
            to="/portfolio"
            variant="outline"
            size="lg"
          >
            View Our Work
          </Button>
        </motion.div>

        <StatsRow />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-white/30"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <FaChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
