import React from 'react';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  label?: string;
  title: string;
  highlightText?: string;
  description?: string;
  centered?: boolean;
  className?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  highlightText,
  description,
  centered = false,
  className,
  dark = false
}) => {
  return (
    <div className={cn('max-w-2xl mb-10 sm:mb-12', centered && 'mx-auto text-center', className)}>
      {label && (
        <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#008000] mb-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#008000] inline-block"></span>
          <span>{label}</span>
        </div>
      )}
      <h2 className={cn(
        'text-section-heading',
        dark ? 'text-white' : 'text-[#111312]'
      )}>
        {title}{' '}
        {highlightText && (
          <span className="text-[#008000] relative inline-block">
            {highlightText}
          </span>
        )}
      </h2>
      {description && (
        <p className={cn(
          'mt-3 text-sm sm:text-[15px] leading-relaxed font-normal',
          dark ? 'text-[#9CA3AF]' : 'text-[#525A55]'
        )}>
          {description}
        </p>
      )}
    </div>
  );
};
