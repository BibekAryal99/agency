import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPaperPlane, FaCheck, FaLinkedinIn, FaXTwitter, FaGithub, FaDribbble } from 'react-icons/fa6';
import { ScrollReveal } from '../../animations/ScrollReveal';
import { cn } from '../../utils/cn';

const socialLinks = [
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaXTwitter, href: '#', label: 'Twitter' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaDribbble, href: '#', label: 'Dribbble' },
];

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />
      <div className="noise absolute inset-0" />

      <div className="container-premium relative z-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-accent p-0.5">
          <div className="relative rounded-3xl bg-dark p-8 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <ScrollReveal variants="fadeInLeft">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                    <FaEnvelope className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight">
                    Stay Ahead of the Curve
                  </h2>
                  <p className="mt-4 text-white/60 leading-relaxed max-w-md">
                    Get exclusive insights, industry trends, and behind-the-scenes stories
                    delivered to your inbox every month.
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    {socialLinks.map((social, i) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={i}
                          href={social.href}
                          aria-label={social.label}
                          className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors duration-200"
                        >
                          <Icon className="w-4 h-4 text-white/60" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variants="fadeInRight">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <FaCheck className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-white mb-2">
                      You're Subscribed!
                    </h3>
                    <p className="text-white/50 text-sm">
                      Thanks for joining. Check your inbox for a welcome email.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <FaEnvelope className="w-5 h-5 text-white/30" />
                      </div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="w-full pl-12 pr-6 py-4 text-base rounded-2xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:bg-white/[0.07] transition-all duration-200"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 px-8 py-4 text-base font-semibold rounded-2xl bg-primary text-white hover:bg-primary-light transition-all duration-200 group"
                    >
                      Subscribe Now
                      <FaPaperPlane className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                    </button>

                    <p className="text-xs text-white/30 text-center">
                      No spam. Unsubscribe anytime. We respect your privacy.
                    </p>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
