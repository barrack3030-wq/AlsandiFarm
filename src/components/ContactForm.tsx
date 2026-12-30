import { useState, type FormEvent } from 'react';
import { AlertCircle, MessageCircle } from 'lucide-react';
import { isWhatsAppConfigured } from '../config/site';
import { useWhatsApp } from './WhatsAppContext';

interface FormValues {
  name: string;
  whatsapp: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: '',
  whatsapp: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactForm() {
  const { openWhatsApp } = useWhatsApp();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Nama wajib diisi (minimal 2 karakter).';
    }
    const digitsOnly = data.whatsapp.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      next.whatsapp = 'Masukkan nomor WhatsApp yang valid.';
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Format email tidak valid.';
    }
    if (data.subject.trim().length < 3) {
      next.subject = 'Subjek pertanyaan wajib diisi.';
    }
    if (data.message.trim().length < 10) {
      next.message = 'Pesan minimal 10 karakter agar kami dapat membantu dengan jelas.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const composedLines = [
      'Halo AL SANDI FARM, saya ingin mengirim pertanyaan melalui website:',
      '',
      `Nama: ${values.name.trim()}`,
      `Nomor WhatsApp: ${values.whatsapp.trim()}`,
      values.email.trim() ? `Email: ${values.email.trim()}` : null,
      `Subjek: ${values.subject.trim()}`,
      '',
      `Pesan: ${values.message.trim()}`,
    ].filter((line): line is string => line !== null);

    openWhatsApp(composedLines.join('\n'), 'Pesan dari Formulir Kontak');
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="border border-[#1B3B2B]/15 bg-[#F3EFE7] px-4 py-3 text-xs leading-relaxed text-[#1B3B2B]">
        Formulir ini menyusun pesan otomatis untuk dilanjutkan melalui <strong>WhatsApp</strong>
        {!isWhatsAppConfigured()
          ? ' (nomor resmi masih berupa placeholder di src/config/site.ts, sehingga pratinjau pesan akan ditampilkan).'
          : '.'}{' '}
        Website ini tidak menyimpan atau mengirim email otomatis melalui server backend.
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]">
            Nama <span className="text-[#8C6A12]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Nama lengkap Anda"
            aria-invalid={Boolean(errors.name)}
            className="min-h-[44px] w-full border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-wa" className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]">
            Nomor WhatsApp <span className="text-[#8C6A12]">*</span>
          </label>
          <input
            id="contact-wa"
            type="tel"
            value={values.whatsapp}
            onChange={(e) => updateField('whatsapp', e.target.value)}
            placeholder="Contoh: 0812xxxxxxxx"
            aria-invalid={Boolean(errors.whatsapp)}
            className="min-h-[44px] w-full border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
          />
          {errors.whatsapp && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.whatsapp}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]">
            Email <span className="font-normal text-[#5B635E]">(opsional)</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="nama@contoh.com"
            aria-invalid={Boolean(errors.email)}
            className="min-h-[44px] w-full border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]">
            Subjek <span className="text-[#8C6A12]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            value={values.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            placeholder="Misalnya: Tanya stok DOC Ayam KUB"
            aria-invalid={Boolean(errors.subject)}
            className="min-h-[44px] w-full border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-[#1B3B2B]">
          Pesan <span className="text-[#8C6A12]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tuliskan kebutuhan produk atau pertanyaan Anda secara singkat..."
          aria-invalid={Boolean(errors.message)}
          className="w-full resize-y border border-[#1B3B2B]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-sm leading-relaxed text-[#222624] placeholder:text-[#5B635E]/60 focus:border-[#1B3B2B] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8C6A12]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#C59B27] px-6 py-3 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D] sm:w-auto cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span>Lanjutkan Pesan via WhatsApp</span>
      </button>
    </form>
  );
}
