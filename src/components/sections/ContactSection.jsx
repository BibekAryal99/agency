import { useForm } from 'react-hook-form';
import { FaLocationDot, FaEnvelope, FaPhone, FaLinkedinIn, FaXTwitter, FaGithub, FaDribbble } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

const projectTypes = [
  'Website Development',
  'Mobile App',
  'UI/UX Design',
  'Brand Identity',
  'Digital Marketing',
  'Consulting',
  'Other',
];

const budgetRanges = [
  'Under $10,000',
  '$10,000 - $25,000',
  '$25,000 - $50,000',
  '$50,000 - $100,000',
  '$100,000+',
];

const contactInfo = [
  {
    icon: FaLocationDot,
    label: 'Office',
    value: '123 Innovation Drive\nSan Francisco, CA 94105',
  },
  {
    icon: FaEnvelope,
    label: 'Email',
    value: 'hello@nexus.agency',
    href: 'mailto:hello@nexus.agency',
  },
  {
    icon: FaPhone,
    label: 'Phone',
    value: '+1 (555) 123-4567',
    href: 'tel:+15551234567',
  },
];

const socialLinks = [
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaXTwitter, href: '#', label: 'Twitter' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaDribbble, href: '#', label: 'Dribbble' },
];

export function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1500));
    reset();
  };

  return (
    <section className="section-padding relative overflow-hidden" id="contact">
      <div className="mesh-gradient absolute inset-0 opacity-20" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Contact"
            title="Let's Talk"
            description="Ready to transform your digital presence? We'd love to hear about your project."
          />
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          <ScrollReveal variants="fadeInLeft" className="lg:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/60 mb-2">
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    {...register('name', { required: 'Name is required' })}
                    placeholder="John Doe"
                    className={cn(
                      'w-full px-4 py-3 text-sm rounded-xl bg-white/5 border text-white placeholder-white/30',
                      'focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200',
                      errors.name ? 'border-red-500/50' : 'border-white/10'
                    )}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/60 mb-2">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                    })}
                    placeholder="john@example.com"
                    className={cn(
                      'w-full px-4 py-3 text-sm rounded-xl bg-white/5 border text-white placeholder-white/30',
                      'focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200',
                      errors.email ? 'border-red-500/50' : 'border-white/10'
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-white/60 mb-2">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-white/60 mb-2">
                    Company
                  </label>
                  <input
                    id="company"
                    {...register('company')}
                    placeholder="Company Inc."
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-white/60 mb-2">
                    Project Type <span className="text-primary">*</span>
                  </label>
                  <select
                    id="projectType"
                    {...register('projectType', { required: 'Select a project type' })}
                    className={cn(
                      'w-full px-4 py-3 text-sm rounded-xl bg-white/5 border text-white',
                      'focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200',
                      errors.projectType ? 'border-red-500/50' : 'border-white/10'
                    )}
                  >
                    <option value="" className="bg-dark">Select type</option>
                    {projectTypes.map((t) => (
                      <option key={t} value={t} className="bg-dark">{t}</option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1 text-xs text-red-400">{errors.projectType.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-white/60 mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    {...register('budget')}
                    className="w-full px-4 py-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200"
                  >
                    <option value="" className="bg-dark">Select range</option>
                    {budgetRanges.map((b) => (
                      <option key={b} value={b} className="bg-dark">{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/60 mb-2">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message', { required: 'Message is required' })}
                  placeholder="Tell us about your project..."
                  className={cn(
                    'w-full px-4 py-3 text-sm rounded-xl bg-white/5 border text-white placeholder-white/30 resize-none',
                    'focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200',
                    errors.message ? 'border-red-500/50' : 'border-white/10'
                  )}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                variant="primary"
                gradient
                loading={isSubmitting}
                className="w-full sm:w-auto"
              >
                Send Message
              </Button>
            </form>
          </ScrollReveal>

          <ScrollReveal variants="fadeInRight" className="lg:col-span-2">
            <div className="space-y-8">
              {contactInfo.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm text-white whitespace-pre-line leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                if (item.href) {
                  return (
                    <a key={i} href={item.href} className="block group">
                      {content}
                    </a>
                  );
                }
                return <div key={i}>{content}</div>;
              })}

              <div className="pt-6 border-t border-white/5">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social, i) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={i}
                        href={social.href}
                        aria-label={social.label}
                        className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all duration-200"
                      >
                        <Icon className="w-4 h-4 text-white/60" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
