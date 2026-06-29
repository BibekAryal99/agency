import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from '../ui/ProjectCard';
import { projects } from '../../data/siteData';
import { cn } from '../../utils/cn';

const categories = ['All', 'Fintech', 'Healthcare', 'E-Commerce', 'SaaS', 'Education', 'CleanTech'];

export function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="section-padding relative overflow-hidden" id="work">
      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Our Work"
            title="Featured Projects"
            description="Explore our portfolio of innovative digital solutions that have helped businesses achieve remarkable results."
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

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  image={project.image}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  technologies={project.technologies}
                  liveUrl={project.link}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <ScrollReveal className="text-center mt-12">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors duration-200 group"
          >
            View Full Portfolio
            <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
