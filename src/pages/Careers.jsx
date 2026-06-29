import { Link } from 'react-router-dom';
import { FaArrowRight, FaLocationDot, FaClock, FaBriefcase, FaCheck, FaHeart, FaBolt, FaMugSaucer, FaUsers, FaChartLine } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';

const jobOpenings = [
  { title: 'Senior React Developer', department: 'Engineering', location: 'San Francisco, CA', type: 'Full-time', description: 'Build and maintain complex React applications for enterprise clients. 5+ years of React experience required.' },
  { title: 'UI/UX Designer', department: 'Design', location: 'New York, NY', type: 'Full-time', description: 'Create intuitive, beautiful interfaces for digital products. Strong portfolio in product design required.' },
  { title: 'Full-Stack Engineer', department: 'Engineering', location: 'London, UK', type: 'Full-time', description: 'Develop end-to-end features across our tech stack. Experience with Node.js and React required.' },
  { title: 'Product Manager', department: 'Product', location: 'San Francisco, CA', type: 'Full-time', description: 'Lead product strategy and execution for client projects. 4+ years of product management experience.' },
  { title: 'Marketing Lead', department: 'Marketing', location: 'Remote', type: 'Full-time', description: 'Own marketing strategy and execution. Experience in B2B tech marketing required.' },
];

const benefits = [
  { icon: FaHeart, title: 'Health & Wellness', description: 'Comprehensive medical, dental, and vision coverage.' },
  { icon: FaBolt, title: 'Growth & Learning', description: 'Annual learning budget and conference attendance.' },
  { icon: FaMugSaucer, title: 'Work-Life Balance', description: 'Flexible hours and remote work options.' },
  { icon: FaUsers, title: 'Team Culture', description: 'Regular team events and offsite retreats.' },
  { icon: FaChartLine, title: 'Equity & Compensation', description: 'Competitive salary and equity packages.' },
  { icon: FaClock, title: 'Flexible PTO', description: 'Unlimited vacation policy that we actually use.' },
];

export default function Careers() {
  return (
    <PageTransition>
      <SEO title="Careers" description="Join the Nexus team and help build the future of digital experiences." path="/careers" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Careers</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Join Our <span className="text-gradient">Team</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Help us shape the future of digital experiences. We&apos;re looking for passionate, creative people.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <ScrollReveal variants="fadeInLeft">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                A Culture of <span className="text-gradient">Excellence</span>
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  At Nexus, we believe that great work comes from great people. We&apos;ve built a culture
                  that fosters creativity, encourages growth, and celebrates diversity of thought.
                </p>
                <p>
                  Our team members enjoy the autonomy to innovate, the support to grow, and the
                  opportunity to work on impactful projects for leading enterprises worldwide.
                </p>
                <p>
                  We&apos;re committed to creating an inclusive environment where every voice is heard
                  and every perspective is valued.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal variants="fadeInRight">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80" alt="Nexus culture" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-12 text-center">
              Open <span className="text-gradient">Positions</span>
            </h2>
          </ScrollReveal>

          <div className="space-y-4 max-w-3xl mx-auto mb-20">
            {jobOpenings.map((job, i) => (
              <ScrollReveal key={job.title} delay={i * 0.05}>
                <div className="group p-6 rounded-2xl glass glass-hover transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-heading font-bold text-white">{job.title}</h3>
                        <Badge variant="primary" size="sm">{job.department}</Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
                        <span className="flex items-center gap-1">
                          <FaLocationDot className="w-3.5 h-3.5" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock className="w-3.5 h-3.5" /> {job.type}
                        </span>
                      </div>
                      <p className="text-sm text-white/50 mt-3">{job.description}</p>
                    </div>
                    <Button variant="outline" size="sm" className="shrink-0 self-start md:self-center">
                      Apply Now <FaArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <SectionHeader
            eyebrow="Benefits"
            title="Why Work at Nexus"
            description="We take care of our team with comprehensive benefits and a supportive culture."
            gradient
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <ScrollReveal key={b.title} delay={i * 0.05}>
                  <div className="p-6 rounded-2xl glass h-full">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-white mb-2">{b.title}</h3>
                    <p className="text-sm text-white/50">{b.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal className="text-center mt-16">
            <p className="text-white/40 mb-4">Don&apos;t see the right role? We&apos;re always looking for talent.</p>
            <Button variant="primary" size="lg" gradient>
              Send Your Resume <FaArrowRight className="w-4 h-4" />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
