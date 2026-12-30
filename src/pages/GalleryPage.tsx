import { useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GalleryGrid } from '../components/GalleryGrid';
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from '../data/gallery';
import { cn, usePageSeo } from '../lib/utils';

export function GalleryPage() {
  usePageSeo({
    title: 'Galeri Peternakan — AL SANDI FARM Toili',
    description:
      'Lihat dokumentasi ayam kampung, bibit KUB, telur ayam kampung dan horn, pakan ternak, dan aktivitas peternakan AL SANDI FARM di Toili.',
  });

  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Semua');

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'Semua') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <section className="bg-[#3B1B0D] text-[#FFFDF8]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Beranda', to: '/' }, { label: 'Galeri' }]}
          />
          <h1 className="mt-5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight">
            Galeri Peternakan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F7E8C8]/80 sm:text-base">
            Klik foto untuk memperbesar tampilan dan gunakan tombol panah atau keyboard untuk
            berpindah antar dokumentasi.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFDF8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-6 border-b border-[#3B1B0D]/10" role="group" aria-label="Filter kategori galeri">
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'border-b pb-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer',
                  selectedCategory === category
                    ? 'border-[#3B1B0D] text-[#3B1B0D]'
                    : 'border-transparent text-[#66584E] hover:text-[#3B1B0D]'
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10">
            <GalleryGrid items={visibleItems} columns="3" />
          </div>

          <p className="mt-10 text-xs leading-relaxed text-[#66584E]">
            Catatan: Foto pada galeri dapat diganti dengan dokumentasi asli AL SANDI FARM
            melalui file{' '}
            <code className="bg-[#F7E8C8] px-1.5 py-0.5 text-[#3B1B0D]">
              src/data/gallery.ts
            </code>
            .
          </p>
        </div>
      </section>
    </>
  );
}
