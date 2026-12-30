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

// wrapper = warna bagian di atas, front = warna bagian di bawah
const variants: Record<WaveVariant, { wrapper: string; front: [string, string, string]; flip?: boolean }> = {
  heroToAlabaster: { wrapper: '', front: ['#FAF8F5', '#FAF8F5', '#FAF8F5'] },
  alabasterToCream: { wrapper: 'bg-[#FAF8F5]', front: ['#F3EFE7', '#F1ECE3', '#EDE8DD'] },
  creamToAlabaster: { wrapper: 'bg-[#F0EBE1]', front: ['#FAF8F5', '#FAF8F5', '#FAF8F5'], flip: true },
  alabasterToFooter: { wrapper: 'bg-[#FAF8F5]', front: ['#12281D', '#1B3B2B', '#254F3A'] },
};

/**
 * Pemisah gelombang berlapis dengan gradasi hijau premium dan garis emas tipis.
 * useId() menjaga ID gradasi tetap unik bila ada beberapa gelombang di satu halaman.
 */
export function WaveDivider({ variant, className }: WaveDividerProps) {
  const uid = useId().replace(/:/g, '');
  const deepId = `${uid}-deep`;
  const leafId = `${uid}-leaf`;
  const frontId = `${uid}-front`;
  const { wrapper, front, flip } = variants[variant];
  const leafEdge = 'M0,90 C190,26 390,26 600,66 C850,114 1080,136 1440,84';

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
        className={cn('block h-[64px] w-full sm:h-[96px] lg:h-[132px]', flip && '-scale-x-100')}
      >
        <defs>
          <linearGradient id={deepId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2E6B3F" />
            <stop offset="55%" stopColor="#1B3B2B" />
            <stop offset="100%" stopColor="#12281D" />
          </linearGradient>
          <linearGradient id={leafId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5A9E45" />
            <stop offset="45%" stopColor="#2E7D32" />
            <stop offset="100%" stopColor="#1B4D30" />
          </linearGradient>
          <linearGradient id={frontId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={front[0]} />
            <stop offset="56%" stopColor={front[1]} />
            <stop offset="100%" stopColor={front[2]} />
          </linearGradient>
        </defs>
        <path
          d="M0,70 C180,8 380,4 590,44 C830,92 1010,126 1220,110 C1330,100 1390,80 1440,62 L1440,140 L0,140 Z"
          fill={`url(#${deepId})`}
        />
        <path d={`${leafEdge} L1440,140 L0,140 Z`} fill={`url(#${leafId})`} />
        <path d={leafEdge} fill="none" stroke="#C59B27" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path
          d="M0,126 C240,68 470,66 690,94 C950,128 1190,132 1440,104 L1440,140 L0,140 Z"
          fill={`url(#${frontId})`}
        />
      </svg>
    </div>
  );
}
