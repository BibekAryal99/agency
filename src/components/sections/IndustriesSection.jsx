import { ScrollReveal } from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';
import { SectionHeader } from '../ui/SectionHeader';
import { industries } from '../../data/siteData';
import {
  FaMoneyBill, FaHeartPulse, FaBagShopping, FaCloud,
  FaGraduationCap, FaFilm, FaBuilding, FaTruck,
} from 'react-icons/fa6';

const iconMap = {
  Banknote: FaMoneyBill, HeartPulse: FaHeartPulse, ShoppingBag: FaBagShopping, Cloud: FaCloud,
  GraduationCap: FaGraduationCap, Film: FaFilm, Building2: FaBuilding, Truck: FaTruck,
};

export function IndustriesSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="industries">
      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Industries"
            title="Industries We Serve"
            description="We bring deep domain expertise across a wide range of industries, delivering tailored solutions that address unique challenges."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.05}>
          {industries.map((industry, i) => {
            const Icon = iconMap[industry.icon];
            return (
              <StaggerItem key={i}>
                <div className="group relative h-full p-8 rounded-2xl glass glass-hover transition-all duration-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                      {Icon && <Icon className="w-7 h-7 text-primary" />}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-primary transition-colors duration-200">
                      {industry.name}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
