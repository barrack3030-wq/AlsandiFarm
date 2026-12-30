import { MessageCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useWhatsApp } from './WhatsAppContext';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  contextLabel?: string;
  variant?: 'gold' | 'brown' | 'outline' | 'link';
  className?: string;
  showIcon?: boolean;
}

export function WhatsAppButton({
  message,
  label = 'Tanya via WhatsApp',
  contextLabel = 'Konsultasi Produk AL SANDI FARM',
  variant = 'gold',
  className,
  showIcon = true,
}: WhatsAppButtonProps) {
  const { openWhatsApp } = useWhatsApp();

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    gold: 'bg-gold-gradient rounded-full text-[#12281D] font-bold px-6 py-2.5 min-h-[44px] shadow-sm hover:shadow-md',
    brown: 'bg-forest-gradient rounded-full text-[#FAF8F5] hover:opacity-95 font-semibold px-6 py-2.5 min-h-[44px] shadow-sm',
    outline:
      'rounded-full border border-[#1B3B2B]/30 bg-transparent text-[#1B3B2B] hover:border-[#1B3B2B] hover:bg-[#EAE5DA]/60 font-semibold px-5 py-2.5 min-h-[44px]',
    link: 'text-[#1B3B2B] hover:text-[#8C6A12] font-semibold underline-offset-4 hover:underline p-0',
  };

  return (
    <button
      type="button"
      onClick={() => openWhatsApp(message, contextLabel)}
      className={cn(
        'inline-flex items-center justify-center gap-2 text-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer',
        variantClasses[variant],
        className
      )}
    >
      {showIcon && <MessageCircle className="h-4 w-4 shrink-0" />}
      <span>{label}</span>
    </button>
  );
}

export function FloatingWhatsAppButton() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <button
      type="button"
      onClick={() => openWhatsApp(undefined, 'Hubungi via WhatsApp')}
      aria-label="Hubungi AL SANDI FARM via WhatsApp"
      className="bg-forest-gradient fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-full px-4 text-sm font-bold text-[#FAF8F5] shadow-lg ring-1 ring-[#C59B27]/55 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer sm:h-12 sm:px-5"
    >
      <span className="bg-gold-gradient flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#12281D]">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp</span>
    </button>
  );
}
