import React from 'react';
import { Phone } from 'lucide-react';
import { BRAND_INFO } from '../../lib/constants';
// import { WhatsAppIcon } from './BrandIcons';
import whatsapp from "../../assets/icons/whatsapp.png"

export const FloatingContactButtons: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      {/* Call Button */}
      <a
        href={`tel:${BRAND_INFO.phone}`}
        aria-label={`Call ${BRAND_INFO.name} at ${BRAND_INFO.phoneFormatted}`}
        title={`Call ${BRAND_INFO.phoneFormatted}`}
        className="w-12 h-12 rounded-full bg-[#008000] hover:bg-[#006600] text-white shadow-[0_6px_20px_rgba(0,128,0,0.35)] flex items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008000] focus-visible:ring-offset-2"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${BRAND_INFO.whatsapp}?text=Hi%20Getup%20Digital%20Solutions,%20I%20would%20like%20to%20discuss%20a%20project.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-[#ffffff] hover:bg-[#1FB858] text-white shadow-[0_6px_20px_rgba(37,211,102,0.35)] flex items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        {/* <WhatsAppIcon className="w-6 h-6" /> */}
        <img src={whatsapp} alt="Whatsapp" className="w-full h-full object-contain rounded-full" />
      </a>
    </div>
  );
};
