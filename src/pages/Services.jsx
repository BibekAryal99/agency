import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheck } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { services, process } from '../data/siteData';
import { FaPalette, FaCode, FaWandMagicSparkles, FaMobileScreen, FaCartShopping, FaMagnifyingGlass, FaBullhorn, FaLayerGroup, FaTableCells, FaFileLines, FaCloud, FaBrain } from 'react-icons/fa6';

const iconMap = { FaPalette, FaCode, FaWandMagicSparkles, FaMobileScreen, FaCartShopping, FaMagnifyingGlass, FaBullhorn, FaLayerGroup, FaTableCells, FaFileLines, FaCloud, FaBrain };

export default function Services() {
  return (
    <PageTransition>
      <SEO title="Services" description="Enterprise-grade digital services including design, development, and marketing." path="/services" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Our Services</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Comprehensive <span className="text-gradient">Digital Services</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              From strategy to execution, we deliver end-to-end digital solutions that transform businesses and drive measurable growth.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center mb-16 p-8 rounded-2xl glass">
              <p className="text-white/70 leading-relaxed text-lg">
                Nexus combines enterprise-grade technical expertise with award-winning design thinking.
                Our team of 200+ experts delivers solutions that scale, perform, and delight users
                across every touchpoint of the digital experience.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || FaCode;
              return (
                <StaggerItem key={service.id}>
                  <div className="group relative h-full p-8 rounded-2xl glass glass-hover transition-all duration-300">
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 gradient-border pointer-events-none" />
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-heading font-bold text-white mb-3">{service.title}</h3>
                      <p className="text-white/60 leading-relaxed mb-6 flex-1">{service.description}</p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {service.features.map((feat, i) => (
                          <Badge key={i} variant="secondary" size="sm">{feat}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding bg-surface/50" id="process">
        <div className="container-premium px-4 md:px-6">
          <SectionHeader
            eyebrow="Our Process"
            title="How We Deliver Excellence"
            description="A proven methodology refined over 500+ successful projects."
            gradient
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {process.slice(0, 6).map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 0.05}>
                <div className="p-6 rounded-2xl glass h-full flex gap-4">
                  <span className="text-3xl font-heading font-bold text-gradient shrink-0">{step.step}</span>
                  <div>
                    <h4 className="text-lg font-heading font-bold text-white mb-1">{step.title}</h4>
                    <p className="text-sm text-white/50">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl p-8 md:p-16 text-center" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15), rgba(6,182,212,0.15))' }}>
              <div className="gradient-border absolute inset-0 rounded-3xl pointer-events-none" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Ready to Transform Your Digital Presence?
              </h2>
              <p className="text-white/60 max-w-lg mx-auto mb-8">
                Let&apos;s discuss how we can help you achieve your business goals.
              </p>
              <Link to="/contact">
                <Button variant="primary" size="xl" gradient>
                  Start Your Project <FaArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
