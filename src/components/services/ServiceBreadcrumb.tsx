import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';

interface ServiceBreadcrumbProps {
  currentService: string;
}

export const ServiceBreadcrumb: React.FC<ServiceBreadcrumbProps> = ({
  currentService,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
      <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs">
        <Link
          to="/"
          className="text-[#525A55] hover:text-[#008000] font-medium transition-colors"
        >
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#929A92]" />
        <Link
          to="/services"
          className="text-[#525A55] hover:text-[#008000] font-medium transition-colors"
        >
          Services
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#929A92]" />
        <span className="text-[#111312] font-semibold">{currentService}</span>
      </nav>

      <Link
        to="/services"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#008000] hover:text-[#006600] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to All Services</span>
      </Link>
    </div>
  );
};
