import { motion } from 'framer-motion';
import { FaLightbulb, FaShield, FaAward, FaHeadphones, FaLayerGroup, FaChartLine, FaCheck } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';
import { cn } from '../../utils/cn';

const features = [
  {
    icon: FaLightbulb,
    title: 'Innovation-first approach',
    description: 'We leverage emerging technologies to create future-ready solutions that keep you ahead of the competition.',
  },
  {
    icon: FaShield,
    title: 'Enterprise-grade security',
    description: 'Bank-level security protocols and compliance frameworks protect your data and your users.',
  },
  {
    icon: FaAward,
    title: 'Award-winning design',
    description: 'Our design has been recognized globally for its creativity, usability, and business impact.',
  },
  {
    icon: FaHeadphones,
    title: 'Dedicated support',
    description: 'Round-the-clock support with dedicated account managers who know your project inside out.',
  },
  {
    icon: FaLayerGroup,
    title: 'Agile methodology',
    description: 'Iterative development with transparent sprints ensures we deliver value at every stage.',
  },
  {
    icon: FaChartLine,
    title: 'Results-driven',
    description: 'Every decision is measured against KPIs that matter — conversions, engagement, and ROI.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden" id="why-us">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal variants="fadeInLeft">
            <div>
              <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
                We Build Digital Products{' '}
                <span className="text-gradient">That Matter</span>
              </h2>
              <p className="mt-6 text-base md:text-lg text-white/60 leading-relaxed">
                With over 15 years of experience delivering enterprise-grade solutions,
                we combine technical excellence with creative vision to build products
                that drive real business outcomes.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <FaCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">End-to-End Delivery</h4>
                    <p className="text-sm text-white/50 mt-1">From strategy to launch, we handle everything.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <FaCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">Proven Track Record</h4>
                    <p className="text-sm text-white/50 mt-1">500+ successful projects delivered globally.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <FaCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">100% Client Satisfaction</h4>
                    <p className="text-sm text-white/50 mt-1">Our clients consistently rate us 5/5.</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variants="fadeInRight">
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.08}>
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <StaggerItem key={i}>
                    <div className="group relative h-full p-6 rounded-2xl glass glass-hover transition-all duration-300">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-base font-heading font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
