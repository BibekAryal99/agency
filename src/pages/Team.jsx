import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { team } from '../data/siteData';



export default function Team() {
  return (
    <PageTransition>
      <SEO title="Our Team" description="Meet the expert team behind Nexus Agency." path="/team" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Our Team</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Meet the <span className="text-gradient">Team</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              A diverse team of experts passionate about crafting exceptional digital experiences.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <div className="group relative rounded-2xl glass overflow-hidden">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="flex gap-2 justify-center">
                      {member.linkedin && (
                        <a href={member.linkedin} className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors" aria-label={`${member.name} LinkedIn`}>
                          <FaLinkedinIn className="w-4 h-4 text-white" />
                        </a>
                      )}
                      {member.twitter && (
                        <a href={member.twitter} className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors" aria-label={`${member.name} Twitter`}>
                          <FaXTwitter className="w-4 h-4 text-white" />
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
                    <p className="text-sm text-primary mb-1">{member.role}</p>
                    <p className="text-xs text-white/30 mb-3">{member.experience}</p>
                    <p className="text-sm text-white/50 line-clamp-2">{member.bio}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Join Our Team
            </h2>
            <p className="text-white/50 max-w-lg mx-auto mb-8">
              We&apos;re always looking for talented individuals to join our growing team.
            </p>
            <a href="/careers">
              <Button variant="primary" size="xl" gradient>
                View Open Positions
              </Button>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
