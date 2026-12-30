import React from 'react';
import { BrandLogoMark } from './BrandLogo';

interface SlideChromeProps {
  pageNumber: number;
  totalPages?: number;
  sectionLabel: string;
  children: React.ReactNode;
  bgClass?: string;
  dark?: boolean;
  hideHeader?: boolean;
  hideFooter?: boolean;
  id?: string;
}

export const SlideChrome: React.FC<SlideChromeProps> = ({
  pageNumber,
  totalPages = 18,
  sectionLabel,
  children,
  bgClass = 'bg-white',
  dark = false,
  hideHeader = false,
  hideFooter = false,
  id,
}) => {
  const padded = String(pageNumber).padStart(2, '0');
  const totalPadded = String(totalPages).padStart(2, '0');
  const borderColor = dark ? 'rgba(255,255,255,0.12)' : '#E2E8F0';
  const mutedText = dark ? '#93A5C0' : '#64748B';
  const brandText = dark ? '#FFFFFF' : '#101D38';

  return (
    <section
      id={id}
      data-slide-number={pageNumber}
      className={`slide-frame flex flex-col justify-between ${bgClass}`}
      style={{
        backgroundColor: dark ? '#101D38' : bgClass.includes('F3F6FA') ? '#F3F6FA' : '#FFFFFF',
      }}
    >
      {/* Top accent hairline */}
      {!dark && (
        <div
          className="h-[3px] w-full shrink-0"
          style={{
            background: 'linear-gradient(90deg, #101D38 0%, #2563EB 65%, #60A5FA 100%)',
          }}
        />
      )}

      {/* Consistent Corporate Header */}
      {!hideHeader && (
        <header
          className="flex items-center justify-between px-14 pt-5 pb-3 shrink-0"
          style={{ borderBottom: `1px solid ${borderColor}` }}
        >
          <div className="flex items-center gap-2.5">
            <BrandLogoMark size={22} variant={dark ? 'light' : 'color'} />
            <span
              className="font-heading text-[11px] font-bold tracking-[0.1em]"
              style={{ color: brandText }}
            >
              SATISH DIGITAL SERVICES
            </span>
          </div>
          <div
            className="font-body text-[11px] font-medium tracking-[0.06em]"
            style={{ color: mutedText }}
          >
            {sectionLabel}
          </div>
        </header>
      )}

      {/* Slide Content Body */}
      <div className="flex-1 min-h-0 relative overflow-hidden">{children}</div>

      {/* Consistent Corporate Footer */}
      {!hideFooter && (
        <footer
          className="flex items-center justify-between px-14 py-3 shrink-0"
          style={{ borderTop: `1px solid ${borderColor}` }}
        >
          <div className="flex items-center gap-3 text-[10.5px]" style={{ color: mutedText }}>
            <span className="font-medium">Business Portfolio</span>
            <span aria-hidden="true">·</span>
            <span>Data Analytics &amp; Graphic Design</span>
          </div>
          <div
            className="font-mono text-[11px] font-medium tabular-nums"
            style={{ color: brandText }}
          >
            {padded} <span style={{ color: mutedText }}>/ {totalPadded}</span>
          </div>
        </footer>
      )}
    </section>
  );
};

interface SlideTitleBlockProps {
  kicker: string;
  title: string;
  subtitle?: string;
  note?: string;
}

export const SlideTitleBlock: React.FC<SlideTitleBlockProps> = ({
  kicker,
  title,
  subtitle,
  note,
}) => (
  <div className="flex items-end justify-between gap-6 mb-5">
    <div>
      <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#2563EB] mb-1">
        {kicker}
      </div>
      <h2
        className="font-heading text-[30px] font-bold tracking-[-0.02em] leading-[1.12] text-[#101D38]"
        style={{ textWrap: 'balance' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-[13.5px] text-[#556275] mt-1.5 max-w-[760px] leading-snug">
          {subtitle}
        </p>
      )}
    </div>
    {note && (
      <div className="text-[11px] font-medium text-[#556275] text-right shrink-0 pb-1">
        {note}
      </div>
    )}
  </div>
);

/**
 * Reusable image wrapper with graceful fallback styling
 */
export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}> = ({ src, alt, className = '', style }) => {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#101D38] text-white/70 text-xs p-4 text-center ${className}`}
        style={style}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
};
