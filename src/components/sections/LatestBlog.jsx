import { Link } from 'react-router-dom';
import { FaArrowRight, FaClock, FaUser, FaCalendarDays } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { StaggerContainer, StaggerItem } from '../../animations/StaggerContainer';
import { SectionHeader } from '../ui/SectionHeader';
import { blogPosts } from '../../data/siteData';
import { cn } from '../../utils/cn';

export function LatestBlog() {
  return (
    <section className="section-padding relative overflow-hidden" id="blog">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Blog"
            title="Latest Insights"
            description="Thought leadership, industry trends, and practical insights from our expert team."
          />
        </ScrollReveal>

        <StaggerContainer className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {blogPosts.slice(0, 6).map((post) => (
            <StaggerItem key={post.id}>
              <Link to={`/blog/${post.slug}`} className="group block h-full">
                <article className="relative h-full rounded-2xl glass glass-hover overflow-hidden transition-all duration-300 flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-primary/10 text-primary border border-primary/20">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-bold text-white mb-3 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-sm text-white/50 leading-relaxed mb-6 line-clamp-2 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-white/40 pt-4 border-t border-white/5">
                      <span className="flex items-center gap-1.5">
                        <FaUser className="w-3.5 h-3.5" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaCalendarDays className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaClock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal className="text-center mt-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors duration-200 group"
          >
            View All Posts
            <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
