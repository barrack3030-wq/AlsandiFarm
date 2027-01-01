import { useId } from 'react';
import { cn } from '../lib/utils';

export type WaveVariant =
  | 'heroToAlabaster'
  | 'alabasterToCream'
  | 'creamToAlabaster'
  | 'alabasterToFooter'
  | 'creamToFooter';

interface WaveDividerProps {
  variant: WaveVariant;
  className?: string;
}

// wrapper = warna bagian di atas, front = warna bagian di bawah
const variants: Record<WaveVariant, { wrapper: string; front: [string, string, string]; flip?: boolean }> = {
  heroToAlabaster: { wrapper: '', front: ['#FAF8F5', '#FAF8F5', '#FAF8F5'] },
  alabasterToCream: { wrapper: 'bg-[#FAF8F5]', front: ['#F3EFE7', '#F1ECE3', '#EDE8DD'] },
  creamToAlabaster: { wrapper: 'bg-[#F0EBE1]', front: ['#FAF8F5', '#FAF8F5', '#FAF8F5'], flip: true },
  alabasterToFooter: { wrapper: 'bg-[#FAF8F5]', front: ['#12281D', '#1B3B2B', '#254F3A'] },
  creamToFooter: { wrapper: 'bg-[#EAE5DA]', front: ['#12281D', '#1B3B2B', '#254F3A'] },
};

/**
 * Pemisah "satin": satu lengkung mengalir dengan kabut hijau lembut.
 * useId() menjaga ID gradasi tetap unik bila ada beberapa gelombang di satu halaman.
 */
export function WaveDivider({ variant, className }: WaveDividerProps) {
  const uid = useId().replace(/:/g, '');
  const mistId = `${uid}-mist`;
  const frontId = `${uid}-front`;
  const { wrapper, front, flip } = variants[variant];

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative -mb-px w-full overflow-hidden leading-none',
        wrapper,
        className
      )}
    >
      <svg
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className={cn('block h-[48px] w-full sm:h-[78px] lg:h-[110px]', flip && '-scale-x-100')}
      >
        <defs>
          <linearGradient id={mistId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5C8F6B" stopOpacity="0" />
            <stop offset="100%" stopColor="#5C8F6B" stopOpacity="0.38" />
          </linearGradient>
          <linearGradient id={frontId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={front[0]} />
            <stop offset="56%" stopColor={front[1]} />
            <stop offset="100%" stopColor={front[2]} />
          </linearGradient>
        </defs>
        <path
          d="M0,20 C360,0 620,104 1000,92 C1230,84 1360,50 1440,30 L1440,140 L0,140 Z"
          fill={`url(#${mistId})`}
        />
        <path
          d="M0,52 C380,30 640,128 1010,116 C1240,108 1360,82 1440,62 L1440,140 L0,140 Z"
          fill={`url(#${frontId})`}
        />
      </svg>
    </div>
  );
}
