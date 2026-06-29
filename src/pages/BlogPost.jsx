import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaCalendarDays, FaUser, FaClock } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { blogPosts } from '../data/siteData';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== slug && p.category === post?.category)
    .slice(0, 3);

  if (!post) {
    return (
      <PageTransition>
        <div className="relative pt-32 pb-20 min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-heading font-bold text-white mb-4">Post Not Found</h1>
            <p className="text-white/50 mb-8">The article you&apos;re looking for doesn&apos;t exist.</p>
            <Link to="/blog">
              <Button variant="primary">Back to Blog <FaArrowLeft className="w-4 h-4" /></Button>
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <SEO title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} />

      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors mb-8">
            <FaArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <Badge variant="primary" size="md" className="mb-4">{post.category}</Badge>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-white/40 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-xs font-semibold text-primary">{post.author[0]}</span>
                  </div>
                  <span>{post.author}</span>
                </div>
                <span className="flex items-center gap-1"><FaCalendarDays className="w-4 h-4" /> {post.date}</span>
                <span className="flex items-center gap-1"><FaClock className="w-4 h-4" /> {post.readTime}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="aspect-[2/1] rounded-2xl overflow-hidden mb-12">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            <ScrollReveal>
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-xl text-white/70 leading-relaxed mb-8 font-medium">
                  {post.excerpt}
                </p>

                <h2 className="text-2xl font-heading font-bold text-white mt-12 mb-4">Introduction</h2>
                <p className="text-white/60 leading-relaxed mb-6">
                  In today&apos;s rapidly evolving digital landscape, staying ahead of the curve is not just an
                  advantage — it&apos;s a necessity. Organizations across every industry are reimagining their
                  digital strategies to meet changing customer expectations and technological advancements.
                </p>
                <p className="text-white/60 leading-relaxed mb-6">
                  This article explores the key trends, strategies, and best practices that are shaping the
                  future of digital experiences. From emerging technologies to design principles, we cover
                  everything you need to know to make informed decisions about your digital initiatives.
                </p>

                <h2 className="text-2xl font-heading font-bold text-white mt-12 mb-4">The Current Landscape</h2>
                <p className="text-white/60 leading-relaxed mb-6">
                  The digital ecosystem continues to evolve at an unprecedented pace. Artificial intelligence,
                  immersive experiences, and personalized interactions are no longer differentiators — they&apos;re
                  baseline expectations. Organizations that fail to adapt risk falling behind competitors who
                  embrace these changes.
                </p>
                <p className="text-white/60 leading-relaxed mb-6">
                  We&apos;re seeing a convergence of technologies that enables richer, more engaging digital
                  experiences. The lines between physical and digital continue to blur, creating new
                  opportunities for brands to connect with their audiences in meaningful ways.
                </p>

                <h2 className="text-2xl font-heading font-bold text-white mt-12 mb-4">Key Takeaways</h2>
                <ul className="space-y-3 text-white/60 leading-relaxed mb-8">
                  <li className="flex gap-3">
                    <span className="text-primary mt-1.5">&#x2022;</span>
                    <span>User experience remains the primary differentiator in digital products</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1.5">&#x2022;</span>
                    <span>Performance and accessibility are non-negotiable for modern web applications</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1.5">&#x2022;</span>
                    <span>AI-powered personalization is becoming a standard feature expectation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary mt-1.5">&#x2022;</span>
                    <span>Cross-platform consistency is critical for brand trust</span>
                  </li>
                </ul>

                <h2 className="text-2xl font-heading font-bold text-white mt-12 mb-4">Looking Ahead</h2>
                <p className="text-white/60 leading-relaxed mb-6">
                  The future of digital experiences is bright, but it requires deliberate strategy and
                  execution. Organizations that invest in understanding their users, leverage modern
                  technologies, and partner with experienced digital agencies will be best positioned
                  for success in the years ahead.
                </p>
                <p className="text-white/60 leading-relaxed mb-12">
                  At Nexus, we&apos;re committed to helping enterprises navigate this complex landscape
                  and build digital experiences that truly make a difference.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="flex items-center gap-4 p-6 rounded-2xl glass mb-12">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="text-xl font-bold text-primary">{post.author[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{post.author}</p>
                  <p className="text-sm text-white/40">
                    {post.category === 'Technology' ? 'Technology Expert' :
                     post.category === 'Design' ? 'Design Lead' :
                     post.category === 'Engineering' ? 'Senior Engineer' : 'Business Strategist'} at Nexus
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="section-padding bg-surface/50">
          <div className="container-premium px-4 md:px-6">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-10 text-center">
                Related <span className="text-gradient">Articles</span>
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rp) => (
                <ScrollReveal key={rp.id}>
                  <Link to={`/blog/${rp.slug}`} className="group block rounded-2xl glass overflow-hidden">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                    </div>
                    <div className="p-5">
                      <Badge variant="primary" size="sm" className="mb-2">{rp.category}</Badge>
                      <h3 className="text-base font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{rp.title}</h3>
                      <div className="flex items-center justify-between text-xs text-white/30 mt-3 pt-3 border-t border-white/5">
                        <span>{rp.author}</span>
                        <span>{rp.date}</span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
