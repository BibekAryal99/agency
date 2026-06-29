import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaXTwitter, FaLinkedinIn, FaDribbble, FaArrowRight, FaCircleCheck, FaSpinner } from 'react-icons/fa6';
import { cn } from '../../utils/cn';
import { footerLinks } from '../../constants/navigation';

const socialLinks = [
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaXTwitter, href: '#', label: 'Twitter' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaDribbble, href: '#', label: 'Dribbble' },
];

const awards = [
  'Awwwards Site of the Year',
  'CSS Design Awards',
  'Webby Award Honoree',
  'Red Dot Design Award',
];

const footerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNewsletterStatus('loading');
    await new Promise((r) => setTimeout(r, 1200));
    setNewsletterStatus('success');
    setEmail('');
    setTimeout(() => setNewsletterStatus('idle'), 3000);
  };

  return (
    <footer className="relative bg-dark border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 mesh-gradient pointer-events-none" />

      <div className="container-premium relative z-10">
        <div className="section-padding">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={footerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8"
          >
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-5">
                <span className="text-2xl font-bold font-heading text-gradient">
                  Nexus
                </span>
              </Link>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                A premier digital agency crafting exceptional experiences that
                elevate brands and drive measurable business growth.
              </p>
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 text-white/50 hover:bg-primary/20 hover:text-primary transition-all duration-200"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold font-heading text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link, i) => (
                  <motion.li key={link.path} custom={i} variants={staggerItem}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold font-heading text-white mb-4">
                Services
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.services.slice(0, 5).map((link, i) => (
                  <motion.li key={link.path} custom={i} variants={staggerItem}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold font-heading text-white mb-4">
                Industries
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.industries.slice(0, 5).map((link, i) => (
                  <motion.li key={link.path} custom={i} variants={staggerItem}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold font-heading text-white mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5">
                {footerLinks.resources.map((link, i) => (
                  <motion.li key={link.path} custom={i} variants={staggerItem}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
            className="mt-12 pt-12 border-t border-white/5"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div>
                <h3 className="text-sm font-semibold font-heading text-white mb-4">
                  Awards & Recognition
                </h3>
                <div className="flex flex-wrap gap-3">
                  {awards.map((award) => (
                    <span
                      key={award}
                      className="inline-flex items-center px-3.5 py-2 text-xs font-medium text-white/60 bg-white/5 rounded-lg border border-white/5"
                    >
                      {award}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold font-heading text-white mb-4">
                  Stay Updated
                </h3>
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      disabled={newsletterStatus === 'loading'}
                      className={cn(
                        'w-full px-4 py-3 text-sm rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30',
                        'focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30',
                        'transition-all duration-200',
                        'disabled:opacity-50 disabled:cursor-not-allowed'
                      )}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'loading' || !email.trim()}
                    className={cn(
                      'flex items-center justify-center px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200',
                      'bg-gradient-to-r from-primary to-secondary text-white',
                      'hover:shadow-lg hover:shadow-primary/25',
                      'disabled:opacity-50 disabled:cursor-not-allowed'
                    )}
                  >
                    {newsletterStatus === 'loading' ? (
                      <FaSpinner className="w-4 h-4 animate-spin" />
                    ) : newsletterStatus === 'success' ? (
                      <FaCircleCheck className="w-4 h-4" />
                    ) : (
                      <FaArrowRight className="w-4 h-4" />
                    )}
                  </button>
                </form>
                {newsletterStatus === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-xs text-green-400"
                  >
                    Thanks for subscribing!
                  </motion.p>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={footerVariants}
            className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p className="text-sm text-white/40">
              &copy; {new Date().getFullYear()} Nexus. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-sm text-white/40 hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-white/40 hover:text-white transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
