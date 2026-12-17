import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ChevronDown, Phone, Mail, MapPin } from 'lucide-react';
import { NAV_LINKS, BRAND_INFO } from '../../lib/constants';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../../data/servicesCatalog';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';
import logoLight from '../../assets/brand/logo.svg';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [servicesExpanded, setServicesExpanded] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#111312] text-white flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between">
            <Link to="/" onClick={onClose}>
              <img
                src={logoLight}
                alt={BRAND_INFO.name}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-[#008000] transition-colors cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="my-6 space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.href);

              if (link.hasMegaMenu) {
                return (
                  <div key={link.name} className="border-b border-white/10 py-2">
                    <button
                      type="button"
                      onClick={() => setServicesExpanded((prev) => !prev)}
                      aria-expanded={servicesExpanded}
                      className="w-full flex items-center justify-between text-xl font-bold py-2 text-left cursor-pointer"
                    >
                      <span className={isActive ? 'text-[#4ADE80]' : 'text-white'}>
                        {link.name}
                      </span>
                      <ChevronDown
                        className={cn(
                          'w-5 h-5 transition-transform duration-200',
                          servicesExpanded && 'rotate-180 text-[#4ADE80]'
                        )}
                      />
                    </button>

                    {servicesExpanded && (
                      <div className="pl-2 pb-3 pt-1 space-y-4">
                        {SERVICE_CATEGORIES.map((category) => (
                          <div key={category.key} className="space-y-1.5">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#4ADE80]">
                              {category.label}
                            </div>
                            <div className="space-y-1 pl-2 border-l border-white/15">
                              {getServicesByCategory(category.key).map((srv) => (
                                <Link
                                  key={srv.slug}
                                  to={`/services/${srv.slug}`}
                                  onClick={onClose}
                                  className="block text-sm text-neutral-300 hover:text-white py-1"
                                >
                                  {srv.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                        <Link
                          to="/services"
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4ADE80] pt-1"
                        >
                          <span>View All Services Overview</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center justify-between text-xl font-bold transition-colors py-3 border-b border-white/10',
                    isActive ? 'text-[#4ADE80]' : 'text-white hover:text-[#4ADE80]'
                  )}
                >
                  <span>{link.name}</span>
                  <ArrowRight className={cn('w-4 h-4', isActive ? 'text-[#4ADE80]' : 'text-white/40')} />
                </Link>
              );
            })}
          </nav>

          {/* Bottom Contact & CTA */}
          <div className="space-y-5 pt-4 border-t border-white/10">
            <Button href="/contact" variant="primary" size="lg" className="w-full rounded-full" showArrow>
              Get a Quote
            </Button>

            <div className="grid grid-cols-1 gap-2 text-xs text-neutral-400">
              <a href={`tel:${BRAND_INFO.phone}`} className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>{BRAND_INFO.phoneFormatted}</span>
              </a>
              <a href={`mailto:${BRAND_INFO.email}`} className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#4ADE80]" />
                <span>{BRAND_INFO.location}</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
