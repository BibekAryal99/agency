import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { TestimonialCard } from '../ui/TestimonialCard';
import { testimonials } from '../../data/siteData';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';

export function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden" id="testimonials">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Testimonials"
            title="What Our Clients Say"
            description="Hear from the businesses we've partnered with to bring their digital visions to life."
          />
        </ScrollReveal>

        <div className="mt-16">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            breakpoints={{
              640: { slidesPerView: 1.5, centeredSlides: true },
              768: { slidesPerView: 2, centeredSlides: true },
              1024: { slidesPerView: 2.5, centeredSlides: true },
              1280: { slidesPerView: 3, centeredSlides: false },
            }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id} className="h-auto">
                <TestimonialCard
                  avatar={t.avatar}
                  name={t.name}
                  role={t.role}
                  quote={t.content}
                  rating={t.rating}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((t) => (
              <span
                key={t.id}
                className="w-2 h-2 rounded-full bg-white/10 transition-all duration-300 swiper-pagination-bullet-active:!bg-primary swiper-pagination-bullet-active:!w-6"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
