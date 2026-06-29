import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { technologies } from '../../data/siteData';
import { cn } from '../../utils/cn';

const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'Design'];

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? technologies
    : technologies.filter((t) => t.category === activeCategory);

  const grouped = filtered.reduce((acc, tech) => {
    if (!acc[tech.category]) acc[tech.category] = [];
    acc[tech.category].push(tech.name);
    return acc;
  }, {});

  return (
    <section className="section-padding relative overflow-hidden" id="tech">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Technology"
            title="Technology Stack"
            description="We leverage cutting-edge technologies to build robust, scalable solutions."
          />
        </ScrollReveal>

        <div className="flex flex-wrap justify-center gap-3 mt-12 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300',
                activeCategory === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {Object.entries(grouped).map(([category, techs]) => (
            <ScrollReveal key={category}>
              <div className="p-6 rounded-2xl glass glass-hover transition-all duration-300 h-full">
                <h3 className="text-lg font-heading font-bold text-white mb-4">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {techs.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 text-sm font-medium rounded-lg bg-white/5 text-white/60 border border-white/10 hover:border-primary/30 hover:text-white transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </motion.div>

        {Object.keys(grouped).length === 0 && (
          <p className="text-center text-white/40 mt-8">No technologies found.</p>
        )}
      </div>
    </section>
  );
}
