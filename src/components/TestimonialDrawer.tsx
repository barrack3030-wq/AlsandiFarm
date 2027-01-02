import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { FARM_EASE } from './MotionPrimitives';
import { useWhatsApp } from './WhatsAppContext';

const RAIL = 'bg-linear-to-r from-[#12281D] via-[#1B3B2B] to-[#2E6147] text-white';

/** Menebalkan nama usaha di dalam kutipan. */
function highlightBrand(text: string): ReactNode[] {
  return text
    .split(/(AL SANDI FARM\.?)/)
    .map((part, i) => (part.startsWith('AL SANDI FARM') ? <strong key={i}>{part}</strong> : part));
}

function RailLabel() {
  return (
    <span className="rotate-180 whitespace-nowrap font-poppins text-[11px] font-bold uppercase tracking-wide [writing-mode:vertical-rl] sm:text-sm">
      Testimoni Pelanggan
    </span>
  );
}

function Initials({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-[#1B3B2B] to-[#2E6147] text-xl font-bold text-white shadow-md sm:h-20 sm:w-20 sm:text-2xl"
    >
      {name
        .split(' ')
        .slice(0, 2)
        .map((word) => word[0])
        .join('')}
    </span>
  );
}

export function TestimonialDrawer() {
  const { openWhatsApp } = useWhatsApp();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="pointer-events-none fixed right-0 top-1/2 z-30 -translate-y-1/2">
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.button
            key="tab"
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={false}
            aria-label="Buka testimoni pelanggan"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.2, ease: FARM_EASE }}
            className={`${RAIL} pointer-events-auto flex h-52 w-9 cursor-pointer items-center justify-center gap-0.5 rounded-l-3xl shadow-lg shadow-[#12281D]/25 sm:h-64 sm:w-16`}
          >
            <RailLabel />
            <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 sm:h-6 sm:w-6" />
          </motion.button>
        ) : (
          <motion.aside
            key="panel"
            aria-label="Testimoni pelanggan"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: FARM_EASE }}
            className={`${RAIL} pointer-events-auto flex w-[min(27rem,94vw)] rounded-l-[2rem] py-3 shadow-2xl shadow-[#12281D]/30`}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup testimoni pelanggan"
              className="flex w-11 shrink-0 cursor-pointer items-center justify-center sm:w-12"
            >
              <RailLabel />
            </button>

            <div className="flex min-h-[15rem] flex-1 flex-col justify-between gap-4 rounded-l-3xl bg-[#FAF8F5] p-5 font-poppins text-[#1B3B2B] sm:p-7">
              {current ? (
                <>
                  <figure aria-live="polite">
                    <Initials name={current.name} />
                    <blockquote className="text-sm leading-relaxed sm:text-[15px]">
                      &ldquo;{highlightBrand(current.quote)}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-bold">
                      ({current.name}, {current.location})
                    </figcaption>
                  </figure>
                  {testimonials.length > 1 && (
                    <div className="flex items-center justify-end gap-3">
                      <span className="text-xs tabular-nums text-[#5B635E]">
                        {index + 1}/{testimonials.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
                        aria-label="Testimoni berikutnya"
                        className="inline-flex h-9 w-12 cursor-pointer items-center justify-center rounded-full border border-[#1B3B2B] transition-colors hover:bg-[#1B3B2B] hover:text-white"
                      >
                        <ArrowRight className="h-5 w-5" />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <p className="text-sm leading-relaxed sm:text-[15px]">
                    Pernah belanja di <strong>AL SANDI FARM</strong>? Ceritakan pengalaman Anda
                    kepada kami.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        'Halo AL SANDI FARM, saya ingin memberi testimoni:\n\nNama:\nDesa/Kecamatan:\nPengalaman saya:\n\nNama dan testimoni saya boleh ditampilkan di website.',
                        'Kirim Testimoni'
                      )
                    }
                    className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-5 text-sm font-bold text-white transition-colors hover:bg-[#254F3A]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Kirim Testimoni</span>
                  </button>
                </>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
