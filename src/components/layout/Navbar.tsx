import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { NAV_LINKS, BRAND_INFO } from '../../lib/constants';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../../data/servicesCatalog';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';
import { MobileMenu } from './MobileMenu';
import logoDark from '../../assets/brand/logo-dark.svg';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [prevPath, setPrevPath] = useState('');
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    if (mobileMenuOpen) setMobileMenuOpen(false);
    if (megaMenuOpen) setMegaMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <>
      <header
        ref={megaMenuRef}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-200 border-b',
          isScrolled
            ? 'py-3 border-[#E2E6E2] shadow-[0_4px_20px_-8px_rgba(17,19,18,0.1)]'
            : 'py-3.5 border-[#EFF2EF]'
        )}
      >
        <Container>
          <div className="flex items-center justify-between gap-6">
            {/* Left: Brand Logo */}
            <Link to="/" className="flex items-center shrink-0 focus:outline-none">
              <img
                src={logoDark}
                alt={BRAND_INFO.name}
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </Link>

            {/* Center: Enterprise Horizontal Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.href);

                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setMegaMenuOpen(true)}
                      onMouseLeave={() => setMegaMenuOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setMegaMenuOpen((prev) => !prev)}
                        aria-expanded={megaMenuOpen}
                        aria-haspopup="true"
                        className={cn(
                          'relative inline-flex items-center gap-1 text-[15px] font-semibold py-2 transition-colors cursor-pointer',
                          isActive || megaMenuOpen
                            ? 'text-[#008000]'
                            : 'text-[#222624] hover:text-[#008000]'
                        )}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 transition-transform duration-200',
                            megaMenuOpen && 'rotate-180'
                          )}
                        />
                        {isActive && (
                          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#008000] rounded-full" />
                        )}
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={cn(
                      'relative text-[15px] font-semibold py-2 transition-colors whitespace-nowrap',
                      isActive
                        ? 'text-[#008000]'
                        : 'text-[#222624] hover:text-[#008000]'
                    )}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#008000] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Primary CTA */}
            <div className="hidden lg:flex items-center shrink-0">
              <Button href="/contact" variant="primary" size="md" showArrow className="rounded-full">
                Get a Quote
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center lg:hidden gap-2">
              <Button href="/contact" variant="primary" size="sm" className="rounded-full">
                Get a Quote
              </Button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-lg text-[#111312] hover:text-[#008000] hover:bg-[#F7F8F7] border border-[#E2E6E2] transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </Container>

        {/* Desktop 4-Column Services Mega-Menu */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
              className="hidden lg:block absolute left-0 right-0 top-full pt-2 px-4 sm:px-8 pointer-events-none"
            >
              <div className="max-w-6xl mx-auto bg-white rounded-2xl border border-[#E2E6E2] shadow-[0_24px_60px_-15px_rgba(17,19,18,0.16)] p-7 pointer-events-auto">
                <div className="grid grid-cols-4 gap-7">
                  {SERVICE_CATEGORIES.map((category) => {
                    const items = getServicesByCategory(category.key);
                    return (
                      <div key={category.key} className="space-y-3">
                        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#008000] pb-2 border-b border-[#EFF2EF]">
                          {category.label}
                        </div>
                        <ul className="space-y-1.5">
                          {items.map((service) => {
                            const isCurrent = location.pathname === `/services/${service.slug}`;
                            return (
                              <li key={service.slug}>
                                <Link
                                  to={`/services/${service.slug}`}
                                  onClick={() => setMegaMenuOpen(false)}
                                  className={cn(
                                    'block rounded-lg px-2.5 py-2 text-[13.5px] font-semibold leading-snug transition-colors',
                                    isCurrent
                                      ? 'bg-[#EAF4EA] text-[#008000]'
                                      : 'text-[#222624] hover:bg-[#F7FAF7] hover:text-[#008000]'
                                  )}
                                >
                                  {service.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Overview Link Bar */}
                <div className="mt-6 pt-4 border-t border-[#EFF2EF] flex items-center justify-between">
                  <span className="text-xs text-[#525A55] font-medium">
                    12 specialized services across marketing, creative production, talent, and technology.
                  </span>
                  <Link
                    to="/services"
                    onClick={() => setMegaMenuOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#008000] hover:text-[#006600] transition-colors"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
