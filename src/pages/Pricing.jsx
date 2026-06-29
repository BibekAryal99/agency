import { useState } from 'react';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Accordion } from '../components/ui/Accordion';
import { PricingCard } from '../components/ui/PricingCard';
import { SEO } from '../components/seo/SEO';
import { faq } from '../data/siteData';

const plans = [
  {
    plan: 'Starter',
    monthlyPrice: '2,999',
    annualPrice: '2,499',
    description: 'Perfect for startups and small teams looking to establish their digital presence.',
    features: [
      'Up to 10 pages design & development',
      'Responsive design',
      'Basic SEO optimization',
      'Contact form integration',
      '1 round of revisions',
      '3 months hosting',
      'Email support',
      '48-hour response time',
    ],
    ctaText: 'Get Started',
    popular: false,
  },
  {
    plan: 'Growth',
    monthlyPrice: '7,999',
    annualPrice: '6,499',
    description: 'Ideal for growing businesses ready to scale their digital operations.',
    features: [
      'Up to 25 pages design & development',
      'Custom animations & interactions',
      'Advanced SEO strategy',
      'CMS integration',
      'API integrations',
      'Performance optimization',
      'Priority email & chat support',
      '24-hour response time',
      'Monthly performance reports',
      'Dedicated project manager',
    ],
    ctaText: 'Get Started',
    popular: true,
  },
  {
    plan: 'Enterprise',
    monthlyPrice: 'Custom',
    annualPrice: 'Custom',
    description: 'Tailored solutions for large organizations with complex requirements.',
    features: [
      'Unlimited pages',
      'Custom web applications',
      'Enterprise-grade security',
      'Dedicated design & dev team',
      'Custom integrations',
      '24/7 priority support',
      'SLA guarantees',
      'Quarterly strategy sessions',
      'On-site workshops',
      'Dedicated account executive',
      'Custom training',
      'White-label options',
    ],
    ctaText: 'Contact Us',
    popular: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <PageTransition>
      <SEO title="Pricing" description="Transparent pricing for enterprise digital services." path="/pricing" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Pricing</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Simple, <span className="text-gradient">Transparent</span> Pricing
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Choose the plan that fits your needs. All plans include a free consultation and discovery call.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-4 mb-12">
              <span className={cn('text-sm font-medium transition-colors', !annual ? 'text-white' : 'text-white/40')}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className={cn(
                  'relative w-14 h-7 rounded-full transition-colors duration-300',
                  annual ? 'bg-primary' : 'bg-white/20'
                )}
                aria-label="Toggle billing period"
              >
                <span className={cn(
                  'absolute top-1 w-5 h-5 rounded-full bg-white transition-transform duration-300',
                  annual ? 'translate-x-8' : 'translate-x-1'
                )} />
              </button>
              <span className={cn('text-sm font-medium transition-colors', annual ? 'text-white' : 'text-white/40')}>
                Annual
                <Badge variant="primary" size="sm" className="ml-2">Save 20%</Badge>
              </span>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <ScrollReveal key={plan.plan}>
                <PricingCard
                  plan={plan.plan}
                  price={plan.monthlyPrice === 'Custom' ? 'Custom' : annual ? plan.annualPrice : plan.monthlyPrice}
                  period={plan.monthlyPrice === 'Custom' ? 'project' : annual ? 'year' : 'month'}
                  description={plan.description}
                  features={plan.features}
                  ctaText={plan.ctaText}
                  popular={plan.popular}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6 max-w-3xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 text-center">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal className="mt-12">
            <div className="rounded-2xl glass p-6 md:p-8">
              <Accordion items={faq} />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
