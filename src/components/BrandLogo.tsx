import React from 'react';

interface BrandLogoMarkProps {
  size?: number;
  variant?: 'color' | 'light' | 'navy';
  className?: string;
}

/**
 * Precision geometric "SD" monogram representing:
 * - Rising analytics bars (Data Analytics)
 * - Clean angled vector plane / nib geometry (Graphic Design)
 */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  size = 44,
  variant = 'color',
  className = '',
}) => {
  const frameFill =
    variant === 'light' ? '#FFFFFF' : variant === 'navy' ? '#101D38' : '#101D38';
  const primaryBar =
    variant === 'light' ? '#101D38' : variant === 'navy' ? '#FFFFFF' : '#FFFFFF';
  const accentBar =
    variant === 'light' ? '#2563EB' : variant === 'navy' ? '#60A5FA' : '#2563EB';
  const sparkBar =
    variant === 'light' ? '#60A5FA' : variant === 'navy' ? '#60A5FA' : '#60A5FA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Satish Digital Services Logo Mark"
    >
      <rect x="0" y="0" width="64" height="64" rx="14" fill={frameFill} />
      {/* Precision geometric frame lines */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="10"
        stroke={variant === 'light' ? 'rgba(16,29,56,0.12)' : 'rgba(96,165,250,0.22)'}
        strokeWidth="1"
      />
      {/* Left ascending analytics bars forming subtle 'S' rhythm */}
      <rect x="14" y="34" width="7" height="16" rx="2" fill={sparkBar} />
      <rect x="24" y="25" width="7" height="25" rx="2" fill={accentBar} />
      {/* Right precision D-curve + peak column representing insight + design */}
      <path
        d="M34 14H40C47.1797 14 53 19.8203 53 27V37C53 44.1797 47.1797 50 40 50H34V14ZM40 21V43C43.866 43 46.5 40.3137 46.5 37V27C46.5 23.6863 43.866 21 40 21Z"
        fill={primaryBar}
      />
      {/* Subtle diagonal insight node */}
      <polygon points="14,29 21,21 21,29" fill={primaryBar} opacity="0.9" />
    </svg>
  );
};

interface BrandLockupProps {
  variant?: 'dark-bg' | 'light-bg';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const BrandLockup: React.FC<BrandLockupProps> = ({
  variant = 'light-bg',
  size = 'md',
  showSubtitle = false,
}) => {
  const iconSize = size === 'lg' ? 56 : size === 'md' ? 40 : 28;
  const titleColor = variant === 'dark-bg' ? '#FFFFFF' : '#101D38';
  const subColor = variant === 'dark-bg' ? '#93C5FD' : '#2563EB';
  const titleSize =
    size === 'lg' ? 'text-[22px]' : size === 'md' ? 'text-[15px]' : 'text-[12px]';
  const subSize =
    size === 'lg' ? 'text-[11px]' : size === 'md' ? 'text-[9.5px]' : 'text-[8px]';

  return (
    <div className="flex items-center gap-3 shrink-0">
      <BrandLogoMark
        size={iconSize}
        variant={variant === 'dark-bg' ? 'light' : 'color'}
      />
      <div className="leading-tight">
        <div
          className={`font-heading font-bold tracking-[0.04em] whitespace-nowrap ${titleSize}`}
          style={{ color: titleColor }}
        >
          SATISH DIGITAL SERVICES
        </div>
        {showSubtitle && (
          <div
            className={`font-body font-medium tracking-[0.14em] uppercase mt-0.5 whitespace-nowrap ${subSize}`}
            style={{ color: subColor }}
          >
            Data Analytics · Graphic Design
          </div>
        )}
      </div>
    </div>
  );
};
