import { Link } from 'react-router-dom';
import { FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { projects } from '../data/siteData';

export default function CaseStudies() {
  const featured = projects[0];
  const others = projects.slice(1);

  return (
    <PageTransition>
      <SEO title="Case Studies" description="Detailed case studies of our enterprise projects and their impact." path="/case-studies" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Case Studies</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Success <span className="text-gradient">Stories</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Discover how we&apos;ve helped enterprises achieve remarkable results through innovative digital solutions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-2xl glass mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
                  <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <Badge variant="primary" size="md" className="mb-4 self-start">{featured.category}</Badge>
                  <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-4">{featured.title}</h2>
                  <p className="text-white/60 mb-6 leading-relaxed">{featured.description}</p>
                  <div className="grid grid-cols-3 gap-6 mb-8">
                    <div>
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Client</p>
                      <p className="text-sm font-semibold text-white">{featured.client}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Duration</p>
                      <p className="text-sm font-semibold text-white">{featured.duration}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Results</p>
                      <p className="text-sm font-semibold text-primary">{featured.results}</p>
                    </div>
                  </div>
                  <div className="space-y-4 mb-8">
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">The Challenge</p>
                      <p className="text-sm text-white/70">{featured.challenge}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Our Solution</p>
                      <p className="text-sm text-white/70">{featured.solution}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {featured.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-medium rounded-lg bg-white/5 text-white/50 border border-white/10">{tech}</span>
                    ))}
                  </div>
                  <Button variant="primary" size="md" gradient>
                    View Live Project <FaArrowUpRightFromSquare className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {others.map((project) => (
              <StaggerItem key={project.id}>
                <div className="group relative rounded-2xl glass overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <Badge variant="primary" size="sm" className="mb-3">{project.category}</Badge>
                    <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-sm text-white/60 mb-4 line-clamp-2">{project.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-xs text-white/30">Client</p>
                        <p className="text-sm font-semibold text-white">{project.client}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-white/30">Duration</p>
                        <p className="text-sm font-semibold text-white">{project.duration}</p>
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-primary/5 mb-4">
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Results</p>
                      <p className="text-sm font-semibold text-primary">{project.results}</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Read Full Case Study <FaArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
