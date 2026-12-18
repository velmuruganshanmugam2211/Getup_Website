import React from 'react';
import { FileText } from 'lucide-react';
import { Container } from '../common/Container';
import { cn } from '../../lib/utils';
import { PdfIcon } from '../common/BrandIcons';

export const SERVICE_PROFILE_PDF_PATH = '/assets/Getup-Services-Profile.pdf';
export const SERVICE_PROFILE_FILENAME = 'Getup-Services-Profile.pdf';

interface DownloadServiceProfileButtonProps {
  label?: string;
  variant?: 'outline' | 'primary';
  className?: string;
}

export const DownloadServiceProfileButton: React.FC<DownloadServiceProfileButtonProps> = ({
  label = 'Download Service Profile',
  variant = 'outline',
  className,
}) => {
  return (
    <a
      href={SERVICE_PROFILE_PDF_PATH}
      download={SERVICE_PROFILE_FILENAME}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-150',
        variant === 'primary'
          ? 'bg-[#008000] hover:bg-[#006600] text-white'
          : 'bg-white hover:bg-[#EAF5EA] text-[#111312] hover:text-[#008000] border border-[#D5DBD6] hover:border-[#008000]',
        className
      )}
    >
      <PdfIcon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};

interface DownloadServiceProfileSectionProps {
  headline?: string;
  description?: string;
  buttonLabel?: string;
  dark?: boolean;
}

export const DownloadServiceProfile: React.FC<DownloadServiceProfileSectionProps> = ({
  headline = 'WANT TO EXPLORE ALL OUR SERVICES?',
  description = 'Download the complete Getup Services Profile and discover everything we can do to support your business.',
  buttonLabel = 'DOWNLOAD COMPLETE SERVICE PROFILE',
  dark = false,
}) => {
  return (
    <section
      className={cn(
        'py-12 sm:py-14 border-y',
        dark
          ? 'bg-[#0B0D0C] text-white border-white/10'
          : 'bg-[#F7F8F7] text-[#111312] border-[#E2E6E2]'
      )}
    >
      <Container>
        <div
          className={cn(
            'rounded-2xl p-6 sm:p-8 lg:p-10 border flex flex-col lg:flex-row lg:items-center justify-between gap-6',
            dark
              ? 'bg-[#141715] border-white/10'
              : 'bg-white border-[#E2E6E2] shadow-2xs'
          )}
        >
          <div className="flex items-start gap-4 max-w-2xl">
            <div
              className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center shrink-0',
                dark
                  ? 'bg-[#008000]/20 text-[#4ADE80] border border-[#008000]/40'
                  : 'bg-[#EAF5EA] text-[#008000] border border-[#008000]/20'
              )}
            >
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <h2
                className={cn(
                  'text-lg sm:text-xl font-bold tracking-tight',
                  dark ? 'text-white' : 'text-[#111312]'
                )}
              >
                {headline}
              </h2>
              <p
                className={cn(
                  'text-xs sm:text-sm leading-relaxed',
                  dark ? 'text-neutral-300' : 'text-[#525A55]'
                )}
              >
                {description}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <DownloadServiceProfileButton
              label={buttonLabel}
              variant="primary"
              className="px-6 py-3"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
