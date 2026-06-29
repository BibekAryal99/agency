import { Link } from 'react-router-dom';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { projects } from '../../data/siteData';
import { cn } from '../../utils/cn';

const caseStudies = projects.slice(0, 3);

export function CaseStudiesSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="case-studies">
      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Case Studies"
            title="Success Stories"
            description="Discover how we've helped businesses overcome challenges and achieve remarkable results."
          />
        </ScrollReveal>

        <div className="mt-16 space-y-20">
          {caseStudies.map((study, i) => (
            <ScrollReveal
              key={study.id}
              variants={i % 2 === 0 ? 'fadeInLeft' : 'fadeInRight'}
            >
              <div className={cn(
                'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center',
                i % 2 !== 0 && 'lg:direction-rtl'
              )}>
                <div className={cn(
                  'relative overflow-hidden rounded-2xl',
                  i % 2 !== 0 && 'lg:order-2'
                )}>
                  <div className="aspect-[4/3]">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent" />
                </div>

                <div className={cn(i % 2 !== 0 && 'lg:order-1')}>
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                    {study.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mt-3 mb-4">
                    {study.title}
                  </h3>
                  <p className="text-white/60 mb-2 text-sm font-medium">
                    Client: <span className="text-white/80">{study.client}</span>
                  </p>
                  <p className="text-white/60 mb-2 text-sm font-medium">
                    Duration: <span className="text-white/80">{study.duration}</span>
                  </p>

                  <div className="mt-6 space-y-5">
                    <div>
                      <h4 className="text-sm font-semibold text-white/80 mb-2">The Challenge</h4>
                      <p className="text-sm text-white/50 leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white/80 mb-2">Our Solution</h4>
                      <p className="text-sm text-white/50 leading-relaxed">{study.solution}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white/80 mb-2">Results</h4>
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20">
                        <span className="text-sm font-bold text-primary">{study.results}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to={study.link}
                    className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-primary hover:text-primary-light transition-colors duration-200 group"
                  >
                    Read Case Study
                    <FaArrowUpRightFromSquare className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
