import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WaveDivider } from '../components/WaveDivider';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { pageSeo } from '../config/seo';
import { usePageSeo } from '../lib/utils';

const areas = [
  'Kabupaten Banggai (Toili, Luwuk, dan sekitarnya)',
  'Banggai Kepulauan',
  'Banggai Laut',
  'Morowali',
  'Morowali Utara',
  'Tojo Una-Una',
  'Poso',
  'Parigi Moutong',
  'Kota Palu',
  'Sigi',
  'Donggala',
  'Tolitoli',
  'Buol',
];

const steps = [
  'Pilih produk dan jumlahnya, lalu kirim pesanan lewat WhatsApp.',
  'Sertakan alamat lengkap, kecamatan, kabupaten, dan tanggal Anda membutuhkannya.',
  'Kami konfirmasi ketersediaan stok, cara pengiriman, jadwal, dan biayanya.',
  'Pengiriman diatur setelah Anda menyetujui rinciannya.',
];

export function DeliveryAreaPage() {
  usePageSeo(pageSeo.delivery);

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Beranda', to: '/' }, { label: 'Area Pengiriman' }]}
          />
          <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
            Area Pengiriman Sulawesi Tengah
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#EAE5DA]/85">
            Dari peternakan kami di Mansahang, Toili, AL SANDI FARM melayani pesanan untuk seluruh
            wilayah Sulawesi Tengah.
          </p>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1B3B2B]">
              Wilayah yang Dilayani
            </h2>
            <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm text-[#222624] sm:grid-cols-2">
              {areas.map((area) => (
                <li key={area} className="border-b border-[#1B3B2B]/10 py-2">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1B3B2B]">Cara Memesan</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[#222624]">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-relaxed text-[#5B635E]">
              Untuk DOC, bibit ayam, telur, dan daging, tanyakan lebih dulu apakah produk tersebut
              bisa dikirim ke lokasi Anda. Lihat pilihannya di{' '}
              <Link to="/produk" className="font-semibold text-[#1B3B2B] underline">
                katalog produk
              </Link>
              .
            </p>
            <div className="mt-7">
              <WhatsAppButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
