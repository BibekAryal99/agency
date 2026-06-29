import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaXmark, FaChevronDown } from 'react-icons/fa6';
import { cn } from '../../utils/cn';
import { mainNavigation } from '../../constants/navigation';

const dropdownVariants = {
  hidden: { opacity: 0, y: 12, scaleY: 0.95, transformOrigin: 'top' },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    y: 8,
    scaleY: 0.95,
    transition: { duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const mobileMenuVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

function NavLinkItem({ item, onMobileClose }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);
  const location = useLocation();

  const hasMegaMenu = item.megaMenu && item.megaMenu.length > 0;
  const hasChildren = item.children && item.children.length > 0;

  const handleMouseEnter = () => {
    if (window.innerWidth < 1024) return;
    clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth < 1024) return;
    timeoutRef.current = setTimeout(() => setIsOpen(false), 100);
  };

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const baseLinkClass = ({ isActive }) =>
    cn(
      'relative text-sm font-medium transition-colors duration-200',
      'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-primary after:to-secondary after:transition-all after:duration-300',
      'hover:after:w-full',
      isActive ? 'text-white after:w-full' : 'text-white/70 hover:text-white'
    );

  const handleClick = () => {
    if (onMobileClose) onMobileClose();
    setIsMobileOpen(false);
  };

  if (hasMegaMenu) {
    return (
      <div
        ref={dropdownRef}
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          onClick={() => {
            if (window.innerWidth < 1024) setIsMobileOpen(!isMobileOpen);
          }}
          className="flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
        >
          {item.label}
          <FaChevronDown
            className={cn(
              'w-3.5 h-3.5 transition-transform duration-200',
              (isOpen || isMobileOpen) && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {(isOpen || isMobileOpen) && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={cn(
                'glass border border-white/5 rounded-2xl p-6 shadow-2xl shadow-black/50',
                'lg:absolute lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:mt-3',
                'lg:min-w-[600px]',
                'lg:grid lg:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] lg:gap-6',
                'space-y-6 lg:space-y-0'
              )}
            >
              {item.megaMenu.map((column) => (
                <div key={column.title}>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-primary mb-3">
                    {column.title}
                  </h4>
                  <ul className="space-y-2">
                    {column.items.map((subItem) => (
                      <li key={subItem.path}>
                        <Link
                          to={subItem.path}
                          onClick={handleClick}
                          className="block text-sm text-white/60 hover:text-white transition-colors duration-200 py-1"
                        >
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (hasChildren) {
    return (
      <div
        ref={dropdownRef}
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          onClick={() => {
            if (window.innerWidth < 1024) setIsMobileOpen(!isMobileOpen);
          }}
          className="flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
        >  
          {item.label}
          <FaChevronDown
            className={cn(
              'w-3.5 h-3.5 transition-transform duration-200',
              (isOpen || isMobileOpen) && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {(isOpen || isMobileOpen) && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={cn(
                'glass border border-white/5 rounded-xl p-3 shadow-2xl shadow-black/50',
                'lg:absolute lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:mt-3 lg:min-w-[200px]'
              )}
            >
              <ul className="space-y-1">
                {item.children.map((child) => (
                  <li key={child.path}>
                    <Link
                      to={child.path}
                      onClick={handleClick}
                      className={cn(
                        'block px-4 py-2.5 text-sm rounded-lg transition-colors duration-200',
                        location.pathname === child.path
                          ? 'text-white bg-white/5'
                          : 'text-white/60 hover:text-white hover:bg-white/5'
                      )}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <NavLink to={item.path} className={baseLinkClass} onClick={handleClick}>
      {item.label}
    </NavLink>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-dark/90 backdrop-blur-xl shadow-lg shadow-black/10'
          : 'bg-transparent'
      )}
    >
      <div className="container-premium">
        <div className="flex items-center justify-between h-20 px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold font-heading text-gradient">
              Nexus
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {mainNavigation.map((item) => (
              <NavLinkItem key={item.path || item.label} item={item} />
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/contact"
              className="relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold font-button rounded-xl text-white bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_200%] animate-gradient hover:shadow-lg hover:shadow-primary/25 transition-shadow duration-200"
            >
              Get in Touch
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative z-50 p-2 text-white hover:text-primary transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FaXmark className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={closeMobile}
              aria-hidden="true"
            />
            <motion.nav
              ref={mobileRef}
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 right-0 bottom-0 z-40 w-full max-w-sm bg-surface border-l border-white/5 overflow-y-auto lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="pt-24 pb-8 px-6">
                <div className="space-y-1">
                  {mainNavigation.map((item, i) => (
                    <motion.div
                      key={item.path || item.label}
                      custom={i}
                      variants={mobileItemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <NavLinkItem item={item} onMobileClose={closeMobile} />
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  custom={mainNavigation.length}
                  variants={mobileItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="mt-8 pt-8 border-t border-white/10"
                >
                  <Link
                    to="/contact"
                    onClick={closeMobile}
                    className="flex items-center justify-center w-full px-8 py-4 text-base font-semibold font-button rounded-xl text-white bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_200%] animate-gradient"
                  >
                    Get in Touch
                  </Link>
                </motion.div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
