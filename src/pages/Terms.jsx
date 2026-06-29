import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';

export default function Terms() {
  return (
    <PageTransition>
      <SEO title="Terms of Service" description="Nexus Agency terms and conditions for services." path="/terms" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Legal</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Terms of <span className="text-gradient">Service</span>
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
            <div className="p-8 rounded-2xl glass space-y-8">
              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <p className="text-white/60 leading-relaxed">
                  By accessing or using the Nexus Agency website and services, you agree to be bound by
                  these Terms of Service. If you do not agree with any part of these terms, you must not
                  use our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">2. Description of Services</h2>
                <p className="text-white/60 leading-relaxed">
                  Nexus Agency provides digital design, development, marketing, and consulting services.
                  The specific scope, deliverables, timeline, and pricing for each project are defined
                  in a separate Service Agreement executed between Nexus and the client.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">3. Intellectual Property</h2>
                <p className="text-white/60 leading-relaxed mb-4">
                  Upon full payment for services, the client retains ownership of all final deliverables
                  specifically created for their project, including:
                </p>
                <ul className="space-y-2 text-white/60">
                  <li className="flex gap-2"><span className="text-primary">&bull;</span> Custom code and software</li>
                  <li className="flex gap-2"><span className="text-primary">&bull;</span> Design assets and visual elements</li>
                  <li className="flex gap-2"><span className="text-primary">&bull;</span> Written content and documentation</li>
                </ul>
                <p className="text-white/60 leading-relaxed mt-4">
                  Nexus retains the right to display completed work in our portfolio and marketing materials
                  unless otherwise agreed upon in writing.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">4. Payment Terms</h2>
                <p className="text-white/60 leading-relaxed">
                  Payment terms are specified in the Service Agreement. Typically, projects require a
                  deposit before work commences, with milestone payments throughout the project lifecycle.
                  All fees are non-refundable unless otherwise specified in writing.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">5. Confidentiality</h2>
                <p className="text-white/60 leading-relaxed">
                  Both parties agree to maintain the confidentiality of all proprietary information shared
                  during the course of the project. This includes business strategies, technical
                  specifications, user data, and any other non-public information.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">6. Limitation of Liability</h2>
                <p className="text-white/60 leading-relaxed">
                  Nexus Agency shall not be liable for any indirect, incidental, special, consequential,
                  or punitive damages resulting from your use of our services. Our total liability for
                  any claim arising from our services shall not exceed the total fees paid by you for
                  the specific project giving rise to the claim.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">7. Warranties</h2>
                <p className="text-white/60 leading-relaxed">
                  We warrant that our services will be performed in a professional manner consistent with
                  industry standards. We do not warrant that our services will be uninterrupted or error-free.
                  Any warranty claims must be made within 30 days of delivery.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">8. Termination</h2>
                <p className="text-white/60 leading-relaxed">
                  Either party may terminate a project agreement with written notice. In the event of
                  termination, the client shall pay for all work completed up to the termination date.
                  Nexus shall deliver all work product completed as of the termination date.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">9. Governing Law</h2>
                <p className="text-white/60 leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of the
                  State of California, without regard to its conflict of law provisions.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">10. Changes to Terms</h2>
                <p className="text-white/60 leading-relaxed">
                  We reserve the right to modify these terms at any time. Changes will be effective
                  immediately upon posting to our website. Your continued use of our services after
                  changes constitutes acceptance of the new terms.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-white mb-4">11. Contact</h2>
                <p className="text-white/60 leading-relaxed">
                  For questions about these terms, please contact us at:
                  <br />
                  Email: legal@nexus.agency
                  <br />
                  Address: 548 Market St, Suite 100, San Francisco, CA 94104
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <p className="text-sm text-white/30">
                  These Terms of Service were last updated on June 15, 2026.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
