import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaXmark, FaChevronDown } from 'react-icons/fa6';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { mainNavigation, footerLinks } from '../../constants/navigation';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveMega(null);
  }, [location]);

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-dark/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    )}>
      <div className="container-premium flex items-center justify-between h-20 px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-heading font-bold text-white text-lg">
            N
          </div>
          <span className="font-heading font-bold text-xl text-white hidden sm:block">
            Nexus
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {mainNavigation.map((item) => (
            <div
              key={item.path}
              className="relative"
              onMouseEnter={() => item.megaMenu && setActiveMega(item.path)}
              onMouseLeave={() => setActiveMega(null)}
            >
              <Link
                to={item.path}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 flex items-center gap-1',
                  location.pathname === item.path
                    ? 'text-white bg-white/5'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                )}
              >
                {item.label}
                {item.megaMenu && (
                  <FaChevronDown className={cn(
                    'w-3.5 h-3.5 transition-transform duration-200',
                    activeMega === item.path && 'rotate-180'
                  )} />
                )}
              </Link>
              {item.megaMenu && activeMega === item.path && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="p-4 rounded-2xl glass border border-white/10 min-w-[500px] grid grid-cols-3 gap-4">
                    {item.megaMenu.map((col) => (
                      <div key={col.title}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">
                          {col.title}
                        </p>
                        <ul className="space-y-2">
                          {col.items.map((link) => (
                            <li key={link.label}>
                              <Link
                                to={link.path}
                                className="text-sm text-white/60 hover:text-white transition-colors duration-200"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {item.children && activeMega === item.path && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="p-3 rounded-xl glass border border-white/10 min-w-[180px]">
                    <ul className="space-y-1">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.path}
                            className="block px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors duration-200"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="primary" size="sm" className="hidden md:inline-flex">
            Get in Touch
          </Button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaXmark className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/5 bg-dark/95 backdrop-blur-xl"
          >
            <nav className="container-premium px-4 py-4 space-y-1">
              {mainNavigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'block px-4 py-3 text-sm font-medium rounded-xl transition-colors duration-200',
                    location.pathname === item.path
                      ? 'text-white bg-white/5'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3">
                <Button variant="primary" size="md" className="w-full">
                  Get in Touch
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-surface overflow-hidden">
      <div className="mesh-gradient absolute inset-0 opacity-30" />
      <div className="container-premium relative z-10 px-4 md:px-6 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12">
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-heading font-bold text-white text-lg">
                N
              </div>
              <span className="font-heading font-bold text-xl text-white">Nexus</span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed mb-6 max-w-xs">
              Enterprise digital agency crafting award-winning experiences that drive business growth.
            </p>
            <div className="flex gap-3">
              {['twitter', 'linkedin', 'github', 'dribbble'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary/20 transition-colors duration-200"
                  aria-label={social}
                >
                  <span className="text-xs text-white/40 font-medium uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">
                {key === 'services' ? 'Services' :
                 key === 'industries' ? 'Industries' :
                 key === 'company' ? 'Company' : 'Resources'}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} Nexus Agency. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-white/30 hover:text-white/50 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-white/30 hover:text-white/50 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
