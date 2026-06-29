import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaChevronRight, FaStar, FaLocationDot, FaPhone, FaEnvelope, FaClock, FaCheck, FaQuoteLeft, FaBuilding, FaHeartPulse, FaBagShopping, FaMoneyBill, FaGraduationCap, FaFilm, FaTruck, FaCloud, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Accordion } from '../components/ui/Accordion';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ServiceCard } from '../components/ui/ServiceCard';
import { TestimonialCard } from '../components/ui/TestimonialCard';
import { SEO } from '../components/seo/SEO';
import { services, projects, stats, process, technologies, industries, testimonials, faq, blogPosts } from '../data/siteData';
import { siteConfig } from '../constants/theme';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="mesh-gradient absolute inset-0" />
      <div className="noise absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark" />

      <div className="container-premium relative z-10 px-4 md:px-6 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">
              Award-Winning Digital Agency
            </Badge>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-heading font-bold leading-[1.05] text-white mb-6 text-shadow-glow">
              We Craft Digital{' '}
              <span className="text-gradient">Experiences</span>
              {' '}That Drive Growth
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed">
              We partner with enterprises to design and build cutting-edge digital products
              that delight users and deliver measurable business results.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="xl" gradient>
                Start Your Project <FaArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl">
                View Our Work
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="flex items-center justify-center gap-8 mt-16">
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-3xl font-heading font-bold text-gradient">{stat.value}</p>
                  <p className="text-xs md:text-sm text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function TrustedCompanies() {
  const logos = ['FinFlow', 'MediConnect', 'ShopVerse', 'DataPulse', 'EduFlex', 'GreenEnergy'];
  return (
    <section className="section-padding border-y border-white/5">
      <div className="container-premium px-4 md:px-6">
        <ScrollReveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/30 mb-10">
            Trusted by Industry Leaders
          </p>
        </ScrollReveal>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {logos.map((name, i) => (
            <ScrollReveal key={name} delay={i * 0.05}>
              <div className="flex items-center gap-2 opacity-30 hover:opacity-60 transition-opacity duration-300">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-white/50">{name[0]}</span>
                </div>
                <span className="text-lg font-heading font-bold text-white/40">{name}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section-padding" id="services">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="What We Do"
          title="Enterprise-Grade Digital Services"
          description="From strategy to execution, we deliver end-to-end digital solutions that transform businesses."
          gradient
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.slice(0, 8).map((service, i) => (
            <ServiceCard key={service.id} title={service.title} description={service.description} features={service.features} icon={service.icon.toLowerCase()} />
          ))}
        </div>
        <ScrollReveal className="text-center mt-12">
          <Link to="/services">
            <Button variant="outline" size="lg">
              View All Services <FaArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section className="section-padding bg-surface/50" id="work">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Our Work"
          title="Featured Projects"
          description="Explore our latest projects showcasing innovative solutions across industries."
          gradient
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 6).map((project, i) => (
            <ProjectCard
              key={project.id}
              image={project.image}
              title={project.title}
              description={project.description}
              category={project.category}
              technologies={project.technologies}
              liveUrl={project.link}
            />
          ))}
        </div>
        <ScrollReveal className="text-center mt-12">
          <Link to="/portfolio">
            <Button variant="outline" size="lg">
              View Full Portfolio <FaArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    { title: 'Enterprise Expertise', description: 'Deep experience with complex enterprise systems and workflows.' },
    { title: 'Award-Winning Design', description: 'Recognized globally for exceptional design and user experience.' },
    { title: 'Technical Excellence', description: 'Modern tech stack with rigorous quality assurance processes.' },
    { title: 'Results-Driven', description: 'Every decision backed by data and measured against KPIs.' },
  ];
  return (
    <section className="section-padding">
      <div className="container-premium px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal variants="fadeInLeft">
            <SectionHeader
              eyebrow="Why Nexus"
              title="Why Leading Enterprises Choose Us"
              description="We combine strategic thinking, technical excellence, and creative vision to deliver exceptional results."
              align="left"
              gradient
            />
            <div className="mt-10 space-y-6">
              {reasons.map((reason, i) => (
                <ScrollReveal key={reason.title} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheck className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">{reason.title}</h4>
                      <p className="text-sm text-white/50">{reason.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal variants="fadeInRight">
            <div className="relative">
              <div className="aspect-square rounded-2xl glass overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" alt="Team collaboration" className="w-full h-full object-cover opacity-80" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -left-6 p-6 rounded-xl glass border border-white/10 max-w-[200px]">
                <p className="text-3xl font-heading font-bold text-gradient">500+</p>
                <p className="text-xs text-white/50 mt-1">Projects Successfully Delivered</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className="section-padding bg-surface/30">
      <div className="container-premium px-4 md:px-6">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center p-8 rounded-2xl glass">
                <p className="text-4xl md:text-5xl font-heading font-bold text-gradient mb-2">{stat.value}</p>
                <p className="text-sm text-white/50">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

function CaseStudiesSection() {
  return (
    <section className="section-padding" id="case-studies">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Case Studies"
          title="Success Stories"
          description="Discover how we've helped enterprises achieve remarkable results."
          gradient
        />
        <div className="mt-16 space-y-8">
          {projects.slice(0, 3).map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 0.1}>
              <div className="group relative overflow-hidden rounded-2xl glass">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="aspect-[4/3] lg:aspect-auto overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <Badge variant="primary" size="sm" className="mb-4 self-start">{project.category}</Badge>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-white/60 mb-4">{project.description}</p>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p className="text-xs text-white/30">Client</p>
                        <p className="text-sm font-semibold text-white">{project.client}</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/30">Duration</p>
                        <p className="text-sm font-semibold text-white">{project.duration}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-white/30">Results</p>
                        <p className="text-sm font-semibold text-primary">{project.results}</p>
                      </div>
                    </div>
                    <Link to={project.link}>
                      <Button variant="outline" size="sm">
                        Read Case Study <FaArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function OurProcess() {
  return (
    <section className="section-padding bg-surface/50" id="process">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Our Process"
          title="How We Bring Ideas to Life"
          description="A proven methodology that ensures consistent, high-quality results."
          gradient
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {process.filter((_, i) => i % 3 === 0).map((step, i) => (
            <ScrollReveal key={step.step} delay={i * 0.1}>
              <div className="p-6 rounded-2xl glass h-full">
                <span className="text-4xl font-heading font-bold text-gradient">{step.step}</span>
                <h4 className="text-lg font-heading font-bold text-white mt-4 mb-2">{step.title}</h4>
                <p className="text-sm text-white/50">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-8">
          <Link to="/services#process">
            <Button variant="ghost" size="md">
              View Full Process <FaChevronRight className="w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="section-padding">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Technology"
          title="Our Tech Stack"
          description="Modern technologies powering enterprise-grade solutions."
          gradient
        />
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {technologies.map((tech, i) => (
            <ScrollReveal key={tech.name} delay={i * 0.03}>
              <div className="px-5 py-3 rounded-xl glass glass-hover text-center min-w-[120px]">
                <p className="text-sm font-semibold text-white">{tech.name}</p>
                <p className="text-[10px] text-white/30 uppercase tracking-wider mt-0.5">{tech.category}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
  const iconComponents = { Banknote: FaMoneyBill, HeartPulse: FaHeartPulse, ShoppingBag: FaBagShopping, Cloud: FaCloud, GraduationCap: FaGraduationCap, Film: FaFilm, Building2: FaBuilding, Truck: FaTruck };
  return (
    <section className="section-padding bg-surface/30" id="industries">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Industries"
          title="Serving Diverse Industries"
          description="Deep domain expertise across multiple sectors."
          gradient
        />
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((industry, i) => {
            const Icon = iconComponents[industry.icon] || FaBuilding;
            return (
              <ScrollReveal key={industry.name} delay={i * 0.05}>
                <Link to="/industries" className="group block p-6 rounded-2xl glass glass-hover transition-all duration-300 text-center">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1">{industry.name}</h4>
                  <p className="text-xs text-white/40">{industry.description}</p>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section-padding" id="testimonials">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Testimonials"
          title="What Our Clients Say"
          description="Hear from the leaders we've partnered with."
          gradient
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} avatar={t.avatar} name={t.name} role={t.role} quote={t.content} rating={t.rating} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="section-padding bg-surface/50" id="faq">
      <div className="container-premium px-4 md:px-6 max-w-3xl mx-auto">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about working with us."
          gradient
        />
        <ScrollReveal className="mt-12">
          <div className="rounded-2xl glass p-6 md:p-8">
            <Accordion items={faq} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function LatestBlog() {
  return (
    <section className="section-padding" id="blog">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Blog"
          title="Latest Insights"
          description="Thought leadership from our team of experts."
          gradient
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(0, 3).map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 0.1}>
              <Link to={`/blog/${post.slug}`} className="group block rounded-2xl glass overflow-hidden">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="p-6">
                  <Badge variant="primary" size="sm">{post.category}</Badge>
                  <h3 className="text-lg font-heading font-bold text-white mt-3 mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-white/50 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-[10px] font-semibold text-primary">{post.author[0]}</span>
                      </div>
                      <span className="text-xs text-white/40">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/30">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal className="text-center mt-12">
          <Link to="/blog">
            <Button variant="outline" size="lg">
              View All Articles <FaArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="section-padding bg-surface/50">
      <div className="container-premium px-4 md:px-6">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl p-8 md:p-16 text-center" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15), rgba(6,182,212,0.15))' }}>
            <div className="gradient-border absolute inset-0 rounded-3xl pointer-events-none" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Stay Ahead of the Curve
            </h2>
            <p className="text-white/60 max-w-lg mx-auto mb-8">
              Get the latest insights on design, technology, and business strategy delivered to your inbox.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                required
              />
              <Button type="submit" variant="primary" gradient>
                Subscribe
              </Button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section-padding" id="contact">
      <div className="container-premium px-4 md:px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Talk About Your Project"
          description="Ready to transform your digital presence? Get in touch with our team."
          gradient
        />
        <ScrollReveal className="mt-12">
          <div className="max-w-lg mx-auto text-center">
            <Link to="/contact">
              <Button variant="primary" size="xl" gradient>
                Start a Conversation <FaArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <p className="text-sm text-white/30 mt-4">
              Free consultation. No obligation.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <SEO title={siteConfig.name} description={siteConfig.description} path="/" />
      <Hero />
      <TrustedCompanies />
      <ServicesSection />
      <FeaturedProjects />
      <WhyChooseUs />
      <StatsSection />
      <CaseStudiesSection />
      <OurProcess />
      <TechStack />
      <IndustriesSection />
      <TestimonialsSection />
      <FAQSection />
      <LatestBlog />
      <NewsletterSection />
      <ContactSection />
    </PageTransition>
  );
}
