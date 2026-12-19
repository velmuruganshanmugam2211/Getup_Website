import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { NAV_LINKS, BRAND_INFO } from '../../lib/constants';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../../data/servicesCatalog';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';
import { MobileMenu } from './MobileMenu';
import { PdfIcon } from '../common/BrandIcons';
import {
  SERVICE_PROFILE_FILENAME,
  SERVICE_PROFILE_PDF_PATH,
} from '../services/DownloadServiceProfile';
import logoDark from '../../assets/brand/logo-dark.svg';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [topOffset, setTopOffset] = useState(68);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [prevPath, setPrevPath] = useState('');
  const megaMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { scrollY, scrollYProgress } = useScroll();

  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname);
    if (mobileMenuOpen) setMobileMenuOpen(false);
    if (megaMenuOpen) setMegaMenuOpen(false);
    if (isHidden) setIsHidden(false);
  }

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 12);
    setTopOffset(Math.max(0, 68 - latest));

    if (megaMenuOpen || mobileMenuOpen) {
      setIsHidden(false);
      return;
    }

    if (latest > 110 && latest > previous + 4) {
      setIsHidden(true);
    } else if (latest < previous - 2 || latest <= 80) {
      setIsHidden(false);
    }
  });

  useEffect(() => {
    const syncOffset = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      setTopOffset(Math.max(0, 68 - y));
    };
    syncOffset();
    window.addEventListener('resize', syncOffset, { passive: true });
    return () => window.removeEventListener('resize', syncOffset);
  }, [location.pathname]);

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
      <motion.header
        ref={megaMenuRef}
        initial={false}
        style={{ top: topOffset }}
        animate={{
          y: isHidden ? '-100%' : '0%',
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed left-0 right-0 z-50 transition-colors duration-200 border-b',
          isScrolled
            ? 'py-2.5 bg-white/92 backdrop-blur-md border-[#E2E6E2] shadow-[0_10px_30px_-10px_rgba(17,19,18,0.12)]'
            : 'py-3 bg-white border-[#EFF2EF]'
        )}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#008000] origin-left pointer-events-none"
        />
        <Container>
          <div className="flex items-center justify-between gap-2 sm:gap-6">
            {/* Left: Brand Logo */}
            <Link to="/" className="flex items-center shrink-0 focus:outline-none">
              <img
                src={logoDark}
                alt={BRAND_INFO.name}
                className="h-7 sm:h-9 w-auto object-contain"
              />
            </Link>

            {/* Center: Enterprise Horizontal Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6"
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
                          'relative inline-flex items-center gap-1 text-[14px] font-medium py-2 transition-colors cursor-pointer',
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
                      'relative text-[14px] font-medium py-2 transition-colors whitespace-nowrap',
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

            {/* Right: PDF Download + Primary CTA */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <a
                href={SERVICE_PROFILE_PDF_PATH}
                download={SERVICE_PROFILE_FILENAME}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4DDD4] bg-white px-3.5 py-2 text-xs font-semibold text-[#111312] hover:border-[#008000] hover:text-[#008000] hover:bg-[#F3F9F3] transition-colors whitespace-nowrap"
              >
                <PdfIcon className="w-3.5 h-3.5 text-[#008000] shrink-0" />
                <span>Download PDF</span>
              </a>
              <Button href="/contact" variant="primary" size="sm" showArrow className="rounded-full">
                Get a Quote
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center lg:hidden gap-1.5 sm:gap-2 shrink-0">
              <a
                href={SERVICE_PROFILE_PDF_PATH}
                download={SERVICE_PROFILE_FILENAME}
                aria-label="Download Service Profile PDF"
                title="Download Service Profile PDF"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4DDD4] bg-white px-2.5 py-1.5 sm:px-3 text-xs font-semibold text-[#111312] hover:border-[#008000] hover:text-[#008000] transition-colors shrink-0"
              >
                <PdfIcon className="w-3.5 h-3.5 text-[#008000] shrink-0" />
                <span className="hidden sm:inline">PDF</span>
              </a>
              <Button
                href="/contact"
                variant="primary"
                size="sm"
                className="rounded-full !px-3 !py-1.5 !text-xs sm:!px-4 sm:!py-2 whitespace-nowrap"
              >
                Get a Quote
              </Button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-lg text-[#111312] hover:text-[#008000] hover:bg-[#F7F8F7] border-[#E2E6E2] transition-colors cursor-pointer shrink-0"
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
                {/* Top Highlighted Overview Bar */}
                <div className="mb-6 flex items-center justify-between gap-4 rounded-xl bg-[#F3F9F3] border border-[#D4E9D4] px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-2 w-2 rounded-full bg-[#008000] shrink-0" />
                    <span className="text-[13px] text-[#1D241F] font-semibold">
                      12 specialized services across marketing, creative production, talent, and technology.
                    </span>
                  </div>
                  <Link
                    to="/services"
                    onClick={() => setMegaMenuOpen(false)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#008000] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#006600] transition-colors shrink-0"
                  >
                    <span>Explore All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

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
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
