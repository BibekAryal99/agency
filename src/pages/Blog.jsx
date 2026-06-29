import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaCalendarDays, FaUser } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { blogPosts } from '../data/siteData';

const categories = ['All', 'Technology', 'Design', 'Engineering', 'Business'];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <PageTransition>
      <SEO title="Blog" description="Insights and thought leadership from the Nexus team." path="/blog" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Blog</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Our <span className="text-gradient">Insights</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Thought leadership, industry insights, and best practices from our team of experts.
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
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-5 py-2.5 text-sm font-medium rounded-xl transition-all duration-300',
                    activeCategory === cat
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
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post) => (
                  <StaggerItem key={post.id}>
                    <Link to={`/blog/${post.slug}`} className="group block rounded-2xl glass overflow-hidden h-full">
                      <div className="aspect-[16/9] overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                      </div>
                      <div className="p-6 flex flex-col h-[calc(100%-200px)]">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="primary" size="sm">{post.category}</Badge>
                          <span className="text-xs text-white/30">{post.readTime}</span>
                        </div>
                        <h3 className="text-lg font-heading font-bold text-white mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                        <p className="text-sm text-white/50 leading-relaxed flex-1">{post.excerpt}</p>
                        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center">
                              <span className="text-[10px] font-semibold text-primary">{post.author[0]}</span>
                            </div>
                            <span className="text-xs text-white/40">{post.author}</span>
                          </div>
                          <span className="text-xs text-white/30 flex items-center gap-1">
                            <FaCalendarDays className="w-3 h-3" /> {post.date}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-white/40">No articles found in this category.</p>
            </div>
          )}

          <ScrollReveal className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Articles <FaArrowRight className="w-4 h-4" />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
