import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheck, FaBullseye, FaEye, FaHeart } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { stats, team } from '../data/siteData';

const values = [
  { icon: FaBullseye, title: 'Excellence', description: 'We hold ourselves to the highest standards in every project we undertake.' },
  { icon: FaEye, title: 'Innovation', description: 'Constantly pushing boundaries to deliver cutting-edge solutions.' },
  { icon: FaHeart, title: 'Partnership', description: 'We build lasting relationships through trust and transparency.' },
];

export default function About() {
  return (
    <PageTransition>
      <SEO title="About Us" description="Learn about Nexus Agency - our story, mission, and team." path="/about" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">About Us</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Our <span className="text-gradient">Story</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Founded in 2009, Nexus has grown from a small design studio into a world-class digital agency
              with 200+ experts across three global offices.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal variants="fadeInLeft">
              <div className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Nexus team" className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="absolute -bottom-6 -right-6 p-6 rounded-xl glass border border-white/10">
                  <p className="text-4xl font-heading font-bold text-gradient">15+</p>
                  <p className="text-xs text-white/50 mt-1">Years of Excellence</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal variants="fadeInRight">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Crafting Digital Excellence Since{' '}
                <span className="text-gradient">2009</span>
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  What started as a two-person design studio in San Francisco has evolved into a global digital agency
                  partnering with Fortune 500 companies and innovative startups alike.
                </p>
                <p>
                  Our team brings together diverse perspectives from top technology companies, design studios,
                  and consulting firms. This rich tapestry of experience allows us to approach every challenge
                  with creativity, precision, and a deep understanding of what drives business success.
                </p>
                <p>
                  We&apos;ve delivered over 500 projects across 20+ countries, earning the trust of industry
                  leaders and winning numerous awards for design excellence and technical innovation.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/30">
        <div className="container-premium px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="text-center p-6 rounded-2xl glass">
                  <p className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-2">{stat.value}</p>
                  <p className="text-sm text-white/50">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-premium px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ScrollReveal variants="fadeInLeft">
              <div className="p-8 rounded-2xl glass h-full">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <FaBullseye className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Our Mission</h3>
                <p className="text-white/60 leading-relaxed">
                  To empower enterprises with digital experiences that drive growth, efficiency, and
                  competitive advantage. We measure our success by the success of our clients.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variants="fadeInRight">
              <div className="p-8 rounded-2xl glass h-full">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                  <FaEye className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4">Our Vision</h3>
                <p className="text-white/60 leading-relaxed">
                  To be the most trusted digital partner for enterprises worldwide, setting the standard
                  for design excellence, technical innovation, and measurable business impact.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6">
          <SectionHeader
            eyebrow="Values"
            title="What We Stand For"
            description="The principles that guide every decision we make."
            align="center"
            gradient
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <ScrollReveal key={v.title} delay={i * 0.1}>
                  <div className="p-8 rounded-2xl glass text-center h-full">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-3">{v.title}</h3>
                    <p className="text-white/60">{v.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-premium px-4 md:px-6 text-center">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl p-8 md:p-16" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15), rgba(6,182,212,0.15))' }}>
              <div className="gradient-border absolute inset-0 rounded-3xl pointer-events-none" />
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Ready to Work Together?
              </h2>
              <p className="text-white/60 max-w-lg mx-auto mb-8">
                Let&apos;s discuss how we can help transform your digital presence.
              </p>
              <Link to="/contact">
                <Button variant="primary" size="xl" gradient>
                  Get in Touch <FaArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
