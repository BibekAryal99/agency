import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';
import { SectionHeader } from '../ui/SectionHeader';
import { ServiceCard } from '../ui/ServiceCard';
import { services } from '../../data/siteData';

const iconMap = {
  Palette: 'palette',
  Code2: 'code',
  Sparkles: 'design',
  Smartphone: 'smartphone',
  ShoppingCart: 'trending',
  Search: 'search',
  Megaphone: 'trending',
  Layers: 'layers',
  Grid3x3: 'layers',
  FileText: 'settings',
  Cloud: 'cloud',
  Brain: 'cpu',
};

export function ServicesSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="services">
      <div className="mesh-gradient absolute inset-0 opacity-30" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="What We Do"
            title="Our Services"
            description="From strategy to execution, we deliver end-to-end digital solutions that transform businesses and drive measurable results."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" staggerDelay={0.05}>
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard
                icon={iconMap[service.icon] || 'code'}
                title={service.title}
                description={service.description}
                features={service.features}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors duration-200 group"
          >
            View All Services
            <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
