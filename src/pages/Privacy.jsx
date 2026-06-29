import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';

export default function Privacy() {
  return (
    <PageTransition>
      <SEO title="Privacy Policy" description="Nexus Agency privacy policy and data handling practices." path="/privacy" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Legal</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Privacy <span className="text-gradient">Policy</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-white/40 text-sm">Last updated: June 15, 2026</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6 max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="prose prose-invert prose-lg max-w-none">
              <div className="p-8 rounded-2xl glass space-y-8">
                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">1. Introduction</h2>
                  <p className="text-white/60 leading-relaxed">
                    Nexus Agency (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                    when you visit our website or use our services.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">2. Information We Collect</h2>
                  <p className="text-white/60 leading-relaxed mb-4">
                    We collect information that you voluntarily provide to us when you:
                  </p>
                  <ul className="space-y-2 text-white/60">
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Fill out a contact form</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Subscribe to our newsletter</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Apply for a job position</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Engage with our services</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">3. How We Use Your Information</h2>
                  <p className="text-white/60 leading-relaxed mb-4">
                    We use the information we collect for the following purposes:
                  </p>
                  <ul className="space-y-2 text-white/60">
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> To provide and maintain our services</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> To communicate with you about our services</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> To send marketing communications (with your consent)</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> To improve our website and services</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> To comply with legal obligations</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">4. Data Protection</h2>
                  <p className="text-white/60 leading-relaxed">
                    We implement appropriate technical and organizational security measures to protect your
                    personal data. This includes encryption, access controls, and regular security audits.
                    However, no method of transmission over the Internet is 100% secure.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">5. Third-Party Disclosure</h2>
                  <p className="text-white/60 leading-relaxed">
                    We do not sell, trade, or transfer your personal information to third parties without
                    your consent, except as required by law or as necessary to provide our services
                    (e.g., payment processing, hosting services).
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">6. Cookies</h2>
                  <p className="text-white/60 leading-relaxed">
                    Our website uses cookies to enhance your browsing experience. You can choose to disable
                    cookies in your browser settings. However, this may affect the functionality of our website.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">7. Your Rights</h2>
                  <p className="text-white/60 leading-relaxed mb-4">
                    Depending on your jurisdiction, you may have the following rights regarding your personal data:
                  </p>
                  <ul className="space-y-2 text-white/60">
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Right to access your personal data</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Right to rectify inaccurate data</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Right to delete your data</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Right to restrict processing</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Right to data portability</li>
                    <li className="flex gap-2"><span className="text-primary">&bull;</span> Right to withdraw consent</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-heading font-bold text-white mb-4">8. Contact Us</h2>
                  <p className="text-white/60 leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at:
                    <br />
                    Email: privacy@nexus.agency
                    <br />
                    Address: 548 Market St, Suite 100, San Francisco, CA 94104
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-sm text-white/30">
                    This policy was last updated on June 15, 2026. We reserve the right to update this
                    policy at any time. Changes will be posted on this page.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
