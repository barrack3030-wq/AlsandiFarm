import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  isWhatsAppConfigured,
  siteConfig,
} from '../config/site';

interface WhatsAppContextValue {
  openWhatsApp: (message?: string, contextLabel?: string) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue | null>(null);

export function useWhatsApp(): WhatsAppContextValue {
  const ctx = useContext(WhatsAppContext);
  if (!ctx) {
    throw new Error('useWhatsApp must be used inside WhatsAppProvider');
  }
  return ctx;
}

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [modalMessage, setModalMessage] = useState<string | null>(null);
  const [contextLabel, setContextLabel] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const closeModal = useCallback(() => {
    setModalMessage(null);
    setCopied(false);
  }, []);

  const openWhatsApp = useCallback((message = DEFAULT_WHATSAPP_MESSAGE, label = 'Pesan WhatsApp') => {
    if (isWhatsAppConfigured()) {
      const url = buildWhatsAppUrl(message);
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setContextLabel(label);
    setModalMessage(message);
    setCopied(false);
  }, []);

  useEffect(() => {
    if (!modalMessage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalMessage, closeModal]);

  const handleCopy = async () => {
    if (!modalMessage) return;
    try {
      await navigator.clipboard.writeText(modalMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <WhatsAppContext.Provider value={{ openWhatsApp }}>
      {children}

      {modalMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12281D]/75 p-4 animate-farm-fade"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-placeholder-title"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-lg border border-[#1B3B2B]/15 bg-[#FAF8F5] p-6 text-[#222624] shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#1B3B2B]/12 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAE5DA] text-[#1B3B2B]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="wa-placeholder-title"
                    className="font-display text-lg font-bold text-[#1B3B2B]"
                  >
                    Nomor WhatsApp Belum Dikonfigurasi
                  </h2>
                  <p className="text-xs text-[#5B635E]">{contextLabel}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#222624]">
              <p>
                Agar tombol WhatsApp langsung terhubung ke akun resmi{' '}
                <strong>{siteConfig.brandName}</strong>, silakan ganti nilai{' '}
                <code className="bg-[#EAE5DA] px-1.5 py-0.5 text-xs font-semibold text-[#1B3B2B]">
                  whatsappNumber
                </code>{' '}
                di file{' '}
                <code className="bg-[#EAE5DA] px-1.5 py-0.5 text-xs font-semibold text-[#1B3B2B]">
                  src/config/site.ts
                </code>{' '}
                dengan nomor internasional tanpa tanda + atau spasi (contoh:{' '}
                <code className="bg-[#EAE5DA] px-1.5 py-0.5 text-xs text-[#1B3B2B]">
                  6281234567890
                </code>
                ).
              </p>

              <div>
                <p className="mb-1.5 text-xs font-semibold text-[#5B635E]">
                  Draf pesan yang siap dikirim:
                </p>
                <div className="border border-[#1B3B2B]/15 bg-[#F3EFE7] p-4 text-sm text-[#1B3B2B]">
                  {modalMessage}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#1B3B2B] bg-transparent px-4 py-2 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#EAE5DA] whitespace-nowrap shrink-0"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Pesan Tersalin' : 'Salin Pesan'}
              </button>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex min-h-[42px] items-center bg-[#C59B27] px-5 py-2 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D] whitespace-nowrap shrink-0"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </WhatsAppContext.Provider>
  );
}
