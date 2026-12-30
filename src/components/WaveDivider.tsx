import { useId } from 'react';
import { cn } from '../lib/utils';

export type WaveVariant =
  | 'heroToAlabaster'
  | 'alabasterToCream'
  | 'creamToAlabaster'
  | 'alabasterToFooter';

interface WaveDividerProps {
  variant: WaveVariant;
  className?: string;
}

/**
 * Full-bleed layered gradient wave divider using the Organic Luxury palette.
 * Uses React useId() so multiple waves on the same page never share gradient IDs.
 */
export function WaveDivider({ variant, className }: WaveDividerProps) {
  const uid = useId().replace(/:/g, '');
  const backGradId = `${uid}-back`;
  const midGradId = `${uid}-mid`;
  const frontGradId = `${uid}-front`;

  if (variant === 'heroToAlabaster') {
    return (
      <div
        aria-hidden="true"
        className={cn('pointer-events-none relative w-full overflow-hidden leading-none', className)}
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[54px] w-full sm:h-[78px] lg:h-[104px]"
        >
          <defs>
            <linearGradient id={backGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C59B27" stopOpacity="0.42" />
              <stop offset="48%" stopColor="#D9B13B" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#254F3A" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id={midGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EAE5DA" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#F3EFE7" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#C59B27" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id={frontGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#FAF8F5" />
            </linearGradient>
          </defs>
          {/* Soft harvest-gold & forest shimmer crest */}
          <path
            d="M0,48 C220,108 460,6 760,52 C1040,94 1260,24 1440,58 L1440,120 L0,120 Z"
            fill={`url(#${backGradId})`}
          />
          {/* Translucent warm stone wave */}
          <path
            d="M0,66 C260,22 520,102 840,58 C1120,20 1280,82 1440,48 L1440,120 L0,120 Z"
            fill={`url(#${midGradId})`}
          />
          {/* Main alabaster surface */}
          <path
            d="M0,78 C290,114 560,36 880,74 C1130,102 1290,62 1440,76 L1440,120 L0,120 Z"
            fill={`url(#${frontGradId})`}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'alabasterToCream') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none relative w-full overflow-hidden bg-[#F3EFE7] leading-none',
          className
        )}
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-[42px] w-full sm:h-[60px] lg:h-[76px]"
        >
          <defs>
            <linearGradient id={backGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C59B27" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#1B3B2B" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#C59B27" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={frontGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F3EFE7" />
              <stop offset="55%" stopColor="#EAE5DA" />
              <stop offset="100%" stopColor="#E3DDD0" />
            </linearGradient>
          </defs>
          <path
            d="M0,26 C260,86 580,2 900,48 C1140,82 1320,24 1440,42 L1440,96 L0,96 Z"
            fill={`url(#${backGradId})`}
          />
          <path
            d="M0,42 C300,92 610,16 940,56 C1180,86 1330,38 1440,54 L1440,96 L0,96 Z"
            fill={`url(#${frontGradId})`}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'creamToAlabaster') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'bg-cream-gradient pointer-events-none relative w-full overflow-hidden leading-none',
          className
        )}
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-[42px] w-full sm:h-[60px] lg:h-[76px]"
        >
          <defs>
            <linearGradient id={backGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1B3B2B" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#C59B27" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1B3B2B" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id={frontGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#FAF8F5" />
            </linearGradient>
          </defs>
          <path
            d="M0,50 C280,6 590,82 910,36 C1160,2 1320,56 1440,34 L1440,96 L0,96 Z"
            fill={`url(#${backGradId})`}
          />
          <path
            d="M0,62 C310,18 620,90 950,48 C1190,18 1330,66 1440,48 L1440,96 L0,96 Z"
            fill={`url(#${frontGradId})`}
          />
        </svg>
      </div>
    );
  }

  // alabasterToFooter
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative -mb-px w-full overflow-hidden bg-[#FAF8F5] leading-none',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 112"
        preserveAspectRatio="none"
        className="block h-[50px] w-full sm:h-[72px] lg:h-[92px]"
      >
        <defs>
          <linearGradient id={backGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C59B27" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#D9B13B" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#254F3A" stopOpacity="0.36" />
          </linearGradient>
          <linearGradient id={midGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#254F3A" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#1B3B2B" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#12281D" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id={frontGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#12281D" />
            <stop offset="56%" stopColor="#1B3B2B" />
            <stop offset="100%" stopColor="#254F3A" />
          </linearGradient>
        </defs>
        <path
          d="M0,42 C240,98 520,8 840,54 C1120,94 1290,26 1440,52 L1440,112 L0,112 Z"
          fill={`url(#${backGradId})`}
        />
        <path
          d="M0,62 C290,22 570,96 890,54 C1140,22 1300,78 1440,48 L1440,112 L0,112 Z"
          fill={`url(#${midGradId})`}
        />
        <path
          d="M0,74 C320,108 620,38 940,72 C1180,96 1320,60 1440,72 L1440,112 L0,112 Z"
          fill={`url(#${frontGradId})`}
        />
      </svg>
    </div>
  );
}
