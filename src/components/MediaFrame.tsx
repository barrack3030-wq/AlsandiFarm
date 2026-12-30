import { useState } from 'react';
import {
  Egg,
  Feather,
  Package,
  ShieldPlus,
  Thermometer,
  Warehouse,
  Wheat,
  Wrench,
} from 'lucide-react';
import type { IllustrationKey } from '../data/categories';
import { cn } from '../lib/utils';

interface MediaFrameProps {
  src?: string;
  alt: string;
  illustrationKey: IllustrationKey;
  label?: string;
  imagePosition?: string;
  className?: string;
  imgClassName?: string;
}

const iconMap = {
  poultry: Feather,
  eggs: Egg,
  chick: Feather,
  feed: Wheat,
  coop: Warehouse,
  incubator: Thermometer,
  nutrition: ShieldPlus,
  supplies: Wrench,
} as const;

const toneMap: Record<IllustrationKey, string> = {
  poultry: 'from-[#1B3B2B] via-[#254F3A] to-[#12281D] text-[#EAE5DA]',
  eggs: 'from-[#EAE5DA] via-[#EAE5DA] to-[#DDD5C5] text-[#1B3B2B]',
  chick: 'from-[#EAE5DA] via-[#EAE5DA] to-[#DDD5C5] text-[#1B3B2B]',
  feed: 'from-[#254F3A] via-[#1B3B2B] to-[#12281D] text-[#C59B27]',
  coop: 'from-[#1B3B2B] via-[#254F3A] to-[#12281D] text-[#EAE5DA]',
  incubator: 'from-[#12281D] via-[#1B3B2B] to-[#254F3A] text-[#C59B27]',
  nutrition: 'from-[#EAE5DA] via-[#EAE5DA] to-[#DDD5C5] text-[#8C6A12]',
  supplies: 'from-[#254F3A] via-[#1B3B2B] to-[#12281D] text-[#C59B27]',
};

/**
 * Menampilkan fotografi autentik dengan fallback visual yang konsisten
 * menggunakan identitas warna AL SANDI FARM bila aset foto belum diisi atau gagal dimuat.
 */
export function MediaFrame({
  src,
  alt,
  illustrationKey,
  label,
  imagePosition = 'object-center',
  className,
  imgClassName,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const Icon = iconMap[illustrationKey] ?? Package;
  const shouldShowFallback = !src || failed;

  if (shouldShowFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-center select-none',
          toneMap[illustrationKey],
          className
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-current/15 pointer-events-none"
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-current/25 bg-current/5">
            <Icon className="h-7 w-7 stroke-[1.6]" />
          </div>
          {label && (
            <span className="max-w-[14rem] font-display text-sm font-semibold tracking-tight opacity-90">
              {label}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#EAE5DA]', className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={cn(
          'h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          imagePosition,
          imgClassName
        )}
      />
    </div>
  );
}
