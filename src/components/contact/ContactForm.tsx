import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Send, ChevronDown, Check } from 'lucide-react';
import { WhatsAppIcon } from '../common/BrandIcons';
import { DEDICATED_SERVICES } from '../../data/servicesCatalog';
import { BRAND_INFO, GOOGLE_SHEETS_CONFIG } from '../../lib/constants';
import { cn } from '../../lib/utils';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    company: '',
    service: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const fullName = `${formData.firstName} ${formData.lastName}`.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setError('Please fill in your First Name, Phone Number, and Email Address.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const scriptUrl = GOOGLE_SHEETS_CONFIG.scriptUrl;
      if (scriptUrl) {
        const payload = new URLSearchParams();
        payload.append('name', fullName);
        payload.append('company', formData.company || 'Not provided');
        payload.append('phone', formData.phone);
        payload.append('email', formData.email);
        payload.append('service', formData.service || 'General Consultation');
        payload.append('budget', 'Not specified');
        payload.append('details', formData.details || 'None');
        payload.append(
          'timestamp',
          new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        );

        await fetch(scriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString(),
        });
      }
      setSubmitted(true);
    } catch (err) {
      console.error('Google Sheets submission error:', err);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Getup Digital Solutions! I'm ${fullName || 'interested in your services'}${
      formData.company ? ` from ${formData.company}` : ''
    }. I'm looking for ${formData.service || 'digital growth solutions'}. ${
      formData.details ? `Details: ${formData.details}` : ''
    }`
  );

  if (submitted) {
    return (
      <div className="p-2 sm:p-2.5 rounded-[28px] bg-white/15 backdrop-blur-md border border-white/25 shadow-2xl">
        <div className="bg-white rounded-[22px] p-8 sm:p-10 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#EAF4EA] text-[#008000] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#008000] bg-[#EAF4EA] px-3 py-1 rounded-full">
              Enquiry Received
            </span>
            <h3 className="text-2xl font-bold text-[#111312]">
              Thank You, {formData.firstName}!
            </h3>
            <p className="text-sm text-[#525A55] max-w-md mx-auto leading-relaxed">
              Our team in Erode has received your details and will reach out shortly.
              You can also continue directly on WhatsApp for faster support.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#008000] px-6 py-3 text-sm font-semibold text-white hover:bg-[#006600] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-[#D4DDD4] px-6 py-3 text-sm font-semibold text-[#111312] hover:border-[#008000] hover:text-[#008000] transition-colors cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full rounded-xl border border-[#E2E6E2] bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#111312] placeholder:text-[#8A938D] focus:border-[#008000] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#008000]/15 transition-all';
  const labelClass = 'block text-xs font-semibold text-[#222624] mb-1.5';

  return (
    <div className="p-2 sm:p-2.5 rounded-[28px] bg-white/15 backdrop-blur-md border border-white/25 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.45)]">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-[22px] p-5 sm:p-7 space-y-4"
      >
        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-first-name" className={labelClass}>
              First Name *
            </label>
            <input
              id="contact-first-name"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Your first name"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-last-name" className={labelClass}>
              Last Name
            </label>
            <input
              id="contact-last-name"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Your last name"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-phone" className={labelClass}>
              Phone Number *
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-company" className={labelClass}>
              Business Name
            </label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your business name"
              className={inputClass}
            />
          </div>

          <div className="relative" ref={dropdownRef}>
            <label htmlFor="contact-service-btn" className={labelClass}>
              Service Interested In
            </label>
            <button
              id="contact-service-btn"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={cn(
                inputClass,
                'flex items-center justify-between gap-2 text-left cursor-pointer',
                dropdownOpen && 'border-[#008000] bg-white ring-2 ring-[#008000]/15'
              )}
            >
              <span
                className={cn(
                  'truncate',
                  formData.service ? 'text-[#111312] font-medium' : 'text-[#8A938D]'
                )}
              >
                {formData.service || 'Select a service'}
              </span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-[#525A55] shrink-0 transition-transform duration-200',
                  dropdownOpen && 'rotate-180 text-[#008000]'
                )}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.ul
                  role="listbox"
                  aria-label="Service Interested In"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 top-full mt-2 z-30 max-h-64 overflow-y-auto rounded-2xl bg-white border border-[#E2E6E2] shadow-[0_20px_50px_-12px_rgba(17,19,18,0.18)] p-1.5 space-y-0.5"
                >
                  {DEDICATED_SERVICES.map((svc) => {
                    const isSelected = formData.service === svc.name;
                    return (
                      <li key={svc.slug} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, service: svc.name }));
                            setDropdownOpen(false);
                            setError('');
                          }}
                          className={cn(
                            'w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] transition-colors cursor-pointer',
                            isSelected
                              ? 'bg-[#EAF4EA] text-[#008000] font-semibold'
                              : 'text-[#222624] hover:bg-[#F7FAF7] hover:text-[#008000]'
                          )}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={cn(
                                'text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0',
                                isSelected
                                  ? 'bg-[#008000] text-white'
                                  : 'bg-[#F0F3F0] text-[#525A55]'
                              )}
                            >
                              {svc.number}
                            </span>
                            <span className="truncate">{svc.name}</span>
                          </div>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#008000] shrink-0" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <label htmlFor="contact-details" className={labelClass}>
            Message
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={4}
            value={formData.details}
            onChange={handleChange}
            placeholder="Write a message about your project or goals..."
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#008000] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#006600] active:scale-[0.99] transition-all disabled:opacity-60 cursor-pointer"
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit'}</span>
          <Send className="w-4 h-4" />
        </button>

        <div className="text-center pt-1">
          <a
            href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#525A55] hover:text-[#008000] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>Prefer instant chat? Message us on WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
};
