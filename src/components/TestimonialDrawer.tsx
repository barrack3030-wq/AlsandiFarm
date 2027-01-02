import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { testimonials } from '../data/testimonials';
import { FARM_EASE } from './MotionPrimitives';
import { useWhatsApp } from './WhatsAppContext';

const avatarStrip = 'data:image/webp;base64,data:image/webp;base64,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';
const RAIL = 'bg-gradient-to-r from-[#267A3C] via-[#4BAE49] to-[#91D34C] text-white';

function highlightBrand(text: string): ReactNode[] {
  return text.split(/(AL SANDI FARM\.?)/).map((part, i) =>
    part.startsWith('AL SANDI FARM') ? <strong key={i}>{part}</strong> : part
  );
}

function RailLabel() {
  return (
    <span className="rotate-180 whitespace-nowrap font-poppins text-[11px] font-bold uppercase tracking-wide [writing-mode:vertical-rl] sm:text-sm">
      Testimoni Pelanggan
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
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="pointer-events-none fixed right-0 top-1/2 z-50 -translate-y-1/2">
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.button key="tab" type="button" onClick={() => setOpen(true)}
            aria-expanded={false} aria-label="Buka testimoni pelanggan"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ duration: 0.2, ease: FARM_EASE }}
            className={`${RAIL} pointer-events-auto flex h-52 w-9 cursor-pointer items-center justify-center gap-0.5 rounded-l-3xl shadow-lg shadow-[#12281D]/25 sm:h-64 sm:w-16`}>
            <RailLabel /><ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 sm:h-6 sm:w-6" />
          </motion.button>
        ) : (
          <motion.aside key="panel" aria-label="Testimoni pelanggan"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: FARM_EASE }}
            className={`${RAIL} pointer-events-auto flex w-[min(54rem,96vw)] rounded-l-[2rem] p-3 shadow-2xl shadow-[#12281D]/30 sm:p-4`}>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup testimoni pelanggan"
              className="flex w-9 shrink-0 cursor-pointer items-center justify-center sm:w-14">
              <RailLabel />
            </button>
            <div className="relative flex min-h-[19rem] min-w-0 flex-1 items-center rounded-l-[1.7rem] bg-[#FBFBFA] px-4 py-8 text-[#1B3B2B] sm:min-h-[20rem] sm:px-7 lg:px-10">
              {current ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div key={index} initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-12}}
                      transition={{duration:0.24}} className="grid w-full grid-cols-1 items-center gap-4 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-7">
                      <div className="relative mx-auto h-24 w-24 shrink-0 overflow-visible rounded-full sm:mx-0 sm:h-28 sm:w-28">
                        <div className="h-full w-full rounded-full bg-white shadow-sm"
                          style={{backgroundImage:`url(${avatarStrip})`,backgroundSize:'500% 100%',backgroundPosition:`${index*25}% center`}}
                          role="img" aria-label={`Foto profil ${current.name}`} />
                        <span aria-hidden="true" className="absolute -right-1 -top-1 flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5FA] text-[27px] font-bold leading-none shadow-sm">
                          <span className="bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#EA4335] bg-clip-text text-transparent">G</span>
                        </span>
                      </div>
                      <div className="min-w-0 pb-7 sm:pb-4">
                        <div className="mb-3 flex gap-0.5 text-[26px] leading-none text-[#F2B400]" aria-label="Lima bintang">★★★★★</div>
                        <blockquote className="max-w-3xl text-[15px] leading-[1.6] text-[#52665A] sm:text-[17px]">
                          “{highlightBrand(current.quote)}”
                        </blockquote>
                        <p className="mt-5 font-poppins text-sm font-bold text-[#367A3D] sm:text-base">({current.name}, {current.location})</p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  <button type="button" onClick={() => setIndex(i => (i + 1) % testimonials.length)}
                    aria-label="Testimoni berikutnya"
                    className="absolute bottom-4 right-4 inline-flex h-10 w-14 cursor-pointer items-center justify-center rounded-full border border-[#3F8C4A] text-[#3F8C4A] transition-colors hover:bg-[#3F8C4A] hover:text-white sm:bottom-6 sm:right-6">
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <div className="absolute bottom-5 left-5 flex gap-1.5 sm:left-8">
                    {testimonials.map((item,i)=><button key={item.name} type="button" onClick={()=>setIndex(i)}
                      aria-label={`Tampilkan testimoni ${i+1}`}
                      className={`h-1.5 rounded-full transition-all ${index===i?'w-6 bg-[#4B8D4C]':'w-1.5 bg-[#4B8D4C]/25'}`}/>)}
                  </div>
                </>
              ) : (
                <div className="p-4">
                  <p className="text-sm">Belum ada testimoni yang ditampilkan.</p>
                  <button type="button" onClick={() => openWhatsApp('Halo AL SANDI FARM, saya ingin memberi testimoni.', 'Kirim Testimoni')}
                    className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-[#1B3B2B] px-5 text-sm font-bold text-white">
                    <MessageCircle className="h-4 w-4" />Kirim Testimoni
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
