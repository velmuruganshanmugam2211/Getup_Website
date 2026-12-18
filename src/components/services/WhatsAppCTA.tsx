import React from 'react';
import { cn } from '../../lib/utils';
import { WhatsAppIcon } from '../common/BrandIcons';

export const WHATSAPP_BASE_URL = 'https://wa.me/918778858467';

export const createWhatsAppLink = (serviceName: string): string => {
  const message = `Hi Getup Digital Solutions! I'm interested in your ${serviceName} service. I would like to know more about the packages, pricing and process. Please share the details.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
};

interface WhatsAppCTAProps {
  serviceName: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'dark';
  size?: 'sm' | 'md';
  className?: string;
}

export const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({
  serviceName,
  label = 'Book Now',
  variant = 'primary',
  size = 'md',
  className,
}) => {
  const variantClasses = {
    primary:
      'bg-[#008000] hover:bg-[#006600] text-white border border-[#008000] shadow-xs',
    outline:
      'bg-white hover:bg-[#EAF5EA] text-[#111312] hover:text-[#008000] border border-[#D5DBD6] hover:border-[#008000]',
    dark: 'bg-[#111312] hover:bg-[#008000] text-white border border-[#111312] hover:border-[#008000]',
  };

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
  };

  return (
    <a
      href={createWhatsAppLink(serviceName)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-150',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      <WhatsAppIcon
        className={cn(
          'shrink-0',
          size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4',
          variant === 'outline' ? 'text-[#25D366]' : 'text-current'
        )}
      />
      <span>{label}</span>
    </a>
  );
};
