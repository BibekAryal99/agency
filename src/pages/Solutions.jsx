import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheck, FaLightbulb, FaBuilding, FaRocket, FaChartLine } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';

const solutionCategories = [
  {
    icon: FaLightbulb,
    title: 'Digital Transformation',
    description: 'End-to-end digital transformation services to modernize your business operations and customer experiences.',
    features: ['Legacy system modernization', 'Digital strategy consulting', 'Cloud migration', 'Process automation', 'Change management', 'Digital maturity assessment'],
    gradient: 'from-primary/10 to-secondary/10',
  },
  {
    icon: FaBuilding,
    title: 'Enterprise Solutions',
    description: 'Scalable, secure enterprise solutions designed for organizations with complex requirements and high standards.',
    features: ['Custom enterprise software', 'ERP integration', 'CRM implementation', 'Enterprise architecture', 'Security & compliance', 'Performance optimization'],
    gradient: 'from-secondary/10 to-accent/10',
  },
  {
    icon: FaRocket,
    title: 'Startup Solutions',
    description: 'Comprehensive digital solutions for startups looking to build, launch, and scale their products quickly.',
    features: ['MVP development', 'Product-market fit validation', 'Rapid prototyping', 'Investor-ready demos', 'Growth strategy', 'Technical advisory'],
    gradient: 'from-accent/10 to-primary/10',
  },
  {
    icon: FaChartLine,
    title: 'Growth Solutions',
    description: 'Data-driven growth solutions to help you acquire, retain, and expand your customer base.',
    features: ['Growth marketing', 'Conversion rate optimization', 'Customer analytics', 'A/B testing', 'Marketing automation', 'Revenue optimization'],
    gradient: 'from-primary/10 to-accent/10',
  },
];

export default function Solutions() {
  return (
    <PageTransition>
      <SEO title="Solutions" description="Enterprise digital solutions for transformation, growth, and innovation." path="/solutions" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Solutions</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Our <span className="text-gradient">Solutions</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Comprehensive solutions designed to address your unique business challenges and drive measurable results.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6 space-y-16">
          {solutionCategories.map((solution, i) => {
            const Icon = solution.icon;
            return (
              <ScrollReveal key={solution.title}>
                <div className={cn('relative overflow-hidden rounded-2xl p-8 md:p-12', `bg-gradient-to-br ${solution.gradient}`)}>
                  <div className="gradient-border absolute inset-0 rounded-2xl pointer-events-none opacity-30" />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    <div>
                      <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">{solution.title}</h2>
                      <p className="text-white/60 leading-relaxed mb-6">{solution.description}</p>
                      <Link to="/contact">
                        <Button variant="primary" size="md" gradient>
                          Learn More <FaArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {solution.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                          <FaCheck className="w-4 h-4 text-primary shrink-0" />
                          <span className="text-sm text-white/70">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6 text-center">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl p-8 md:p-16" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15), rgba(6,182,212,0.15))' }}>
              <div className="gradient-border absolute inset-0 rounded-3xl pointer-events-none" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Not Sure Which Solution Fits?
              </h2>
              <p className="text-white/60 max-w-lg mx-auto mb-8">
                Schedule a free consultation and we&apos;ll help you find the right approach.
              </p>
              <Link to="/contact">
                <Button variant="primary" size="xl" gradient>
                  Book a Consultation <FaArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
