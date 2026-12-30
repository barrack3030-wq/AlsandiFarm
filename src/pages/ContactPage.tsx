import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WaveDivider } from '../components/WaveDivider';
import { siteConfig } from '../config/site';
import { usePageSeo } from '../lib/utils';

export function ContactPage() {
  usePageSeo({
    title: 'Kontak — AL SANDI FARM Toili, Banggai',
    description:
      'Hubungi AL SANDI FARM di Toili, Kabupaten Banggai untuk informasi Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak.',
  });

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Beranda', to: '/' }, { label: 'Kontak' }]}
          />
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
            Hubungi Kami
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#EAE5DA]/85">
            Siap membantu pertanyaan Anda seputar Telur Ayam Kampung, Telur Ayam Horn, Daging
            Ayam Kampung, DOC/Bibit Ayam KUB, dan Pakan Ternak di {siteConfig.location.full}.
          </p>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Informasi Kontak */}
          <div className="lg:col-span-5">
            <div className="border border-[#1B3B2B]/15 bg-[#F3EFE7] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[#1B3B2B]">
                {siteConfig.brandName}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-wide text-[#8C6A12]">
                {siteConfig.tagline}
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3B2B]" />
                  <div>
                    <p className="font-bold text-[#1B3B2B]">Lokasi</p>
                    <p className="mt-0.5 text-[#5B635E]">{siteConfig.location.full}</p>
                    <p className="mt-1 text-xs text-[#5B635E]">{siteConfig.location.note}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3B2B]" />
                  <div>
                    <p className="font-bold text-[#1B3B2B]">WhatsApp</p>
                    <p className="mt-0.5 text-[#5B635E]">
                      {siteConfig.contact.whatsappDisplay}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3B2B]" />
                  <div>
                    <p className="font-bold text-[#1B3B2B]">Telepon</p>
                    <p className="mt-0.5 text-[#5B635E]">{siteConfig.contact.phoneDisplay}</p>
                  </div>
                </li>

                {siteConfig.contact.emailDisplay && (
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3B2B]" />
                  <div>
                    <p className="font-bold text-[#1B3B2B]">Email</p>
                    <p className="mt-0.5 text-[#5B635E]">{siteConfig.contact.emailDisplay}</p>
                  </div>
                </li>
                )}

                {siteConfig.contact.operatingHours && (
                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1B3B2B]" />
                  <div>
                    <p className="font-bold text-[#1B3B2B]">Jam Operasional</p>
                    <p className="mt-0.5 text-[#5B635E]">
                      {siteConfig.contact.operatingHours}
                    </p>
                  </div>
                </li>
                )}
              </ul>

              <div className="mt-7 border-t border-[#1B3B2B]/12 pt-6">
                <WhatsAppButton
                  label="Chat Langsung via WhatsApp"
                  contextLabel="Chat AL SANDI FARM"
                  variant="brown"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Formulir Pesan via WhatsApp */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-[#1B3B2B]">
              Kirim Pertanyaan
            </h2>
            <p className="mt-2 text-sm text-[#5B635E]">
              Isi formulir singkat di bawah ini untuk menyiapkan pesan terstruktur ke WhatsApp
              AL SANDI FARM.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Peta Wilayah Umum Toili */}
      <section className="bg-[#EAE5DA] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#8C6A12]">Wilayah Layanan</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1B3B2B]">
                Toili, Kabupaten Banggai
              </h2>
              <p className="mt-1.5 max-w-xl text-sm text-[#222624]/80">
                Peta menampilkan gambaran umum wilayah Toili. Alamat jalan dan titik lokasi
                spesifik dapat dikonfirmasi langsung bersama kami.
              </p>
            </div>
            <a
              href={siteConfig.location.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#1B3B2B] px-4 py-2 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#1B3B2B] hover:text-[#FAF8F5] whitespace-nowrap shrink-0"
            >
              <span>Buka Wilayah di Maps</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden border border-[#1B3B2B]/15 bg-[#FAF8F5]">
            <iframe
              title="Peta wilayah umum Toili, Kabupaten Banggai, Sulawesi Tengah"
              src={siteConfig.location.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
