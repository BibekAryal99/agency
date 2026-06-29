import { Link } from 'react-router-dom';
import { FaArrowRight, FaBuilding, FaHeartPulse, FaBagShopping, FaMoneyBill, FaGraduationCap, FaFilm, FaTruck, FaCloud } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { industries, projects } from '../data/siteData';

const iconMap = { FaMoneyBill, FaHeartPulse, FaBagShopping, FaCloud, FaGraduationCap, FaFilm, FaBuilding, FaTruck };

export default function Industries() {
  return (
    <PageTransition>
      <SEO title="Industries" description="Industry-specific digital solutions for enterprises." path="/industries" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Industries</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Industries We <span className="text-gradient">Serve</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Deep domain expertise across multiple sectors, delivering tailored solutions that address
              industry-specific challenges and opportunities.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry) => {
              const Icon = iconMap[industry.icon] || FaBuilding;
              return (
                <StaggerItem key={industry.name}>
                  <div className="group relative p-8 rounded-2xl glass glass-hover transition-all duration-300 h-full">
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 gradient-border pointer-events-none" />
                    <div className="relative z-10">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-primary transition-colors">{industry.name}</h3>
                      <p className="text-white/60 leading-relaxed mb-6">{industry.description}</p>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors"
                      >
                        Learn More <FaArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-12 text-center">
              Featured <span className="text-gradient">Projects</span> by Industry
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 6).map((project) => (
              <ScrollReveal key={project.id}>
                <div className="group rounded-2xl glass overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <Badge variant="primary" size="sm" className="mb-2">{project.category}</Badge>
                    <h3 className="text-lg font-heading font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-sm text-white/50">{project.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-premium px-4 md:px-6 text-center">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl p-8 md:p-16" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15), rgba(6,182,212,0.15))' }}>
              <div className="gradient-border absolute inset-0 rounded-3xl pointer-events-none" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Don&apos;t See Your Industry?
              </h2>
              <p className="text-white/60 max-w-lg mx-auto mb-8">
                We work across many more sectors. Contact us to discuss your specific needs.
              </p>
              <Link to="/contact">
                <Button variant="primary" size="xl" gradient>
                  Talk to Us <FaArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
