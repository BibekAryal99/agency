import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa6';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Button } from '../components/ui/Button';
import { SEO } from '../components/seo/SEO';

export default function NotFound() {
  return (
    <PageTransition>
      <SEO title="404 - Page Not Found" description="The page you're looking for doesn't exist." />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />

        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-heading font-bold text-gradient leading-none mb-4">
              404
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-4">
              Page Not Found
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-white/50 max-w-md mx-auto mb-10 leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
              Let&apos;s get you back on track.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <Link to="/">
              <Button variant="primary" size="xl" gradient>
                <FaArrowLeft className="w-5 h-5" /> Back to Home
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
