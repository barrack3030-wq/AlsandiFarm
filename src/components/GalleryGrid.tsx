import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { cn } from '../lib/utils';
import { FARM_EASE } from './MotionPrimitives';

interface GalleryGridProps {
  items: GalleryItem[];
  columns?: '2' | '3' | '6';
}

export function GalleryGrid({ items, columns = '3' }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div
        className={cn(
          'grid gap-4 sm:gap-5',
          columns === '6'
            ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
            : cn('grid-cols-1 sm:grid-cols-2', columns === '3' && 'lg:grid-cols-3')
        )}
      >
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.45, delay: (idx % 6) * 0.04, ease: FARM_EASE }}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              'group relative flex flex-col overflow-hidden rounded-2xl border border-[#3B1B0D]/8 bg-[#FFFDF8] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F2A900]'
            )}
          >
            <div
              className={cn(
                'relative w-full overflow-hidden bg-[#F7E8C8]',
                columns === '6' ? 'aspect-square' : 'aspect-[4/3]'
              )}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className={cn(
                  'h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]',
                  item.imagePosition ?? 'object-center'
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  'absolute inset-0 bg-gradient-to-t from-[#2A1208]/80 via-[#2A1208]/15 to-transparent transition-opacity duration-200',
                  columns === '6' ? 'opacity-0 group-hover:opacity-90' : 'opacity-80 group-hover:opacity-95'
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute flex items-center justify-center rounded-full opacity-0 transition-all duration-200 group-hover:scale-105 group-hover:opacity-100',
                  columns === '6'
                    ? 'left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 bg-[#F2A900] text-[#3B1B0D]'
                    : 'right-3 top-3 h-9 w-9 bg-[#3B1B0D]/80 text-[#FFFDF8]'
                )}
              >
                <Expand className="h-4 w-4" />
              </span>
              {columns !== '6' && (
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#FFFDF8]">
                  <p className="text-xs font-medium text-[#F2A900]">{item.category}</p>
                  <h3 className="mt-0.5 font-display text-sm font-bold leading-snug sm:text-base">
                    {item.title}
                  </h3>
                </div>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`Tampilan diperbesar: ${activeItem.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1208]/94 p-4 sm:p-6"
            onClick={close}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.26, ease: FARM_EASE }}
              className="relative flex w-full max-w-5xl flex-col bg-[#3B1B0D] text-[#FFFDF8] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#F7E8C8]/15 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F2A900]">
                    {activeItem.category}
                    <span aria-hidden="true" className="mx-1.5 text-[#F7E8C8]/50">
                      ·
                    </span>
                    <span className="tabular-nums text-[#F7E8C8]/80">
                      {activeIndex + 1} / {items.length}
                    </span>
                  </p>
                  <h3 className="truncate font-display text-base font-bold text-[#FFFDF8]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Tutup lightbox"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F7E8C8]/25 text-[#FFFDF8] transition-colors hover:border-[#F2A900] hover:text-[#F2A900] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative overflow-hidden bg-[#2A1208]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.22, ease: FARM_EASE }}
                    referrerPolicy="no-referrer"
                    className={cn(
                      'max-h-[68vh] w-full object-contain',
                      activeItem.imagePosition ?? 'object-center'
                    )}
                  />
                </AnimatePresence>

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#3B1B0D]/85 text-[#FFFDF8] ring-1 ring-[#F7E8C8]/25 transition-colors hover:bg-[#F2A900] hover:text-[#3B1B0D] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#3B1B0D]/85 text-[#FFFDF8] ring-1 ring-[#F7E8C8]/25 transition-colors hover:bg-[#F2A900] hover:text-[#3B1B0D] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-[#F7E8C8]/15 px-4 py-3.5 text-sm text-[#F7E8C8]/90 sm:px-6">
                {activeItem.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
