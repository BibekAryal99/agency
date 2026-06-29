import { useForm } from 'react-hook-form';
import { FaLocationDot, FaPhone, FaEnvelope, FaClock, FaArrowRight } from 'react-icons/fa6';
import { FaLinkedinIn, FaXTwitter, FaGithub, FaDribbble } from 'react-icons/fa6';
import { cn } from '../utils/cn';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PageTransition } from '../animations/PageTransition';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { SEO } from '../components/seo/SEO';
import { toast } from 'sonner';

const officeLocations = [
  { city: 'San Francisco', address: '548 Market St, Suite 100, San Francisco, CA 94104', phone: '+1 (415) 555-0123', email: 'sf@nexus.agency' },
  { city: 'New York', address: '30 Rockefeller Plaza, New York, NY 10112', phone: '+1 (212) 555-0456', email: 'nyc@nexus.agency' },
  { city: 'London', address: '22 Bishopsgate, London EC2N 4BQ, UK', phone: '+44 (20) 7555-0789', email: 'ldn@nexus.agency' },
];

const socials = [
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { icon: FaXTwitter, label: 'Twitter', href: '#' },
  { icon: FaGithub, label: 'GitHub', href: '#' },
  { icon: FaDribbble, label: 'Dribbble', href: '#' },
];

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    toast.success('Message sent successfully! We\'ll get back to you within 24 hours.');
    reset();
  };

  return (
    <PageTransition>
      <SEO title="Contact" description="Get in touch with Nexus Agency. Let's discuss your project." path="/contact" />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="mesh-gradient absolute inset-0" />
        <div className="noise absolute inset-0 opacity-30" />
        <div className="container-premium relative z-10 px-4 md:px-6 text-center">
          <ScrollReveal>
            <Badge variant="primary" size="lg" dot className="mb-6">Contact</Badge>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 text-shadow-glow">
              Get in <span className="text-gradient">Touch</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed">
              Ready to start your project? We&apos;d love to hear from you. Get in touch and let&apos;s discuss
              how we can help transform your digital presence.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-premium px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal variants="fadeInRight">
              <div className="p-8 rounded-2xl glass">
                <h2 className="text-2xl font-heading font-bold text-white mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">Full Name</label>
                      <input
                        id="name"
                        {...register('name', { required: 'Name is required' })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">Email Address</label>
                      <input
                        id="email"
                        type="email"
                        {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                        placeholder="john@company.com"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white/70 mb-2">Phone Number</label>
                      <input
                        id="phone"
                        type="tel"
                        {...register('phone')}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-white/70 mb-2">Company</label>
                      <input
                        id="company"
                        {...register('company')}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                        placeholder="Company Inc."
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">Message</label>
                    <textarea
                      id="message"
                      rows={5}
                      {...register('message', { required: 'Message is required' })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors text-sm resize-none"
                      placeholder="Tell us about your project..."
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" variant="primary" size="lg" gradient className="w-full">
                    Send Message <FaArrowRight className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </ScrollReveal>

            <ScrollReveal variants="fadeInLeft">
              <div className="space-y-6">
                <h2 className="text-2xl font-heading font-bold text-white mb-6">Contact Information</h2>

                <div className="p-6 rounded-2xl glass">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <FaPhone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Phone</p>
                      <p className="text-sm text-white/50">+1 (415) 555-0123</p>
                      <p className="text-sm text-white/50">+44 (20) 7555-0789</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl glass">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                      <FaEnvelope className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Email</p>
                      <p className="text-sm text-white/50">hello@nexus.agency</p>
                      <p className="text-sm text-white/50">support@nexus.agency</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl glass">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <FaClock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Business Hours</p>
                      <p className="text-sm text-white/50">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-sm text-white/50">Saturday: 10:00 AM - 4:00 PM</p>
                      <p className="text-sm text-white/50">Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a key={s.label} href={s.href} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label={s.label}>
                        <Icon className="w-5 h-5 text-white/50" />
                      </a>
                    );
                  })}
                </div>

                <h3 className="text-lg font-heading font-bold text-white pt-4">Our Offices</h3>

                {officeLocations.map((office) => (
                  <div key={office.city} className="p-5 rounded-2xl glass">
                    <div className="flex items-start gap-3">
                      <FaLocationDot className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-white mb-1">{office.city}</p>
                        <p className="text-xs text-white/40">{office.address}</p>
                        <p className="text-xs text-white/40 mt-1">{office.phone}</p>
                        <p className="text-xs text-primary mt-0.5">{office.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface/50">
        <div className="container-premium px-4 md:px-6">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden glass h-[400px] flex items-center justify-center">
              <div className="text-center p-8">
                <FaLocationDot className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                <p className="text-white/40 text-sm">Interactive map placeholder</p>
                <p className="text-white/20 text-xs mt-1">548 Market St, San Francisco, CA 94104</p>
                <a
                  href="https://maps.google.com/?q=548+Market+St+San+Francisco+CA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm text-primary hover:text-primary-light transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
