import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { projects } from '../data/siteData';

const categories = ['All', 'Fintech', 'Healthcare', 'E-Commerce', 'Education', 'CleanTech'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <PageTransition>
      <SEO title="Portfolio" description="Explore our portfolio of enterprise digital projects." path="/portfolio" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Our Work</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Our <span className="text-gradient">Portfolio</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Explore our latest projects showcasing innovative solutions across industries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={cn(
                    'px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-300',
                    activeFilter === cat
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'bg-white/5 text-white/50 hover:text-white hover:bg-white/10 border border-white/5'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((project) => (
                  <StaggerItem key={project.id}>
                    <div className="group relative rounded-2xl glass overflow-hidden">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                      <Badge variant="primary" size="sm" className="absolute top-4 left-4">{project.category}</Badge>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                        <div className="flex gap-3">
                          {project.technologies.slice(0, 3).map((tech) => (
                            <span key={tech} className="px-3 py-1.5 text-xs font-medium rounded-lg bg-white/10 backdrop-blur-sm text-white">{tech}</span>
                          ))}
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-sm text-white/60 line-clamp-2">{project.description}</p>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                          <span className="text-xs text-white/30">{project.client}</span>
                          <span className="text-xs font-semibold text-primary">{project.results}</span>
                        </div>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/40">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Want to See Your Project Here?
            </h2>
            <p className="text-white/50 max-w-lg mx-auto mb-8">
              Let&apos;s build something extraordinary together.
            </p>
            <Button variant="primary" size="xl" gradient>
              Start Your Project <FaArrowRight className="w-4 h-4" />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
