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
  poultry: 'from-[#3B1B0D] via-[#4D2514] to-[#2A1208] text-[#F7E8C8]',
  eggs: 'from-[#F7E8C8] via-[#EFE0BC] to-[#E5D0A2] text-[#3B1B0D]',
  chick: 'from-[#F7E8C8] via-[#F2E0B6] to-[#E6C577] text-[#3B1B0D]',
  feed: 'from-[#4A2512] via-[#3B1B0D] to-[#2B140A] text-[#F2A900]',
  coop: 'from-[#3B1B0D] via-[#532A17] to-[#2A1208] text-[#F7E8C8]',
  incubator: 'from-[#2A1208] via-[#3B1B0D] to-[#592F17] text-[#F2A900]',
  nutrition: 'from-[#F7E8C8] via-[#F4E3BE] to-[#EBD3A0] text-[#B52A1D]',
  supplies: 'from-[#462110] via-[#3B1B0D] to-[#2B140A] text-[#F2A900]',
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
    <div className={cn('relative overflow-hidden bg-[#F7E8C8]', className)}>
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
