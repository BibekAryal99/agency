import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Accordion } from '../ui/Accordion';
import { faq } from '../../data/siteData';

export function FAQSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="faq">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Got questions? We've got answers. Here's what you need to know about working with us."
          />
        </ScrollReveal>

        <ScrollReveal className="mt-16 max-w-3xl mx-auto">
          <div className="p-6 md:p-8 rounded-2xl glass">
            <Accordion items={faq} />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
