import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Compass,
  Egg,
  Feather,
  Package,
  Target,
  Thermometer,
  Warehouse,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GalleryGrid } from '../components/GalleryGrid';
import { WaveDivider } from '../components/WaveDivider';
import {
  FARM_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { brandAssets, siteConfig } from '../config/site';
import { galleryItems } from '../data/gallery';
import { usePageSeo } from '../lib/utils';

const focusAreas = [
  {
    icon: Egg,
    title: 'Telur Ayam Kampung & Horn',
    description:
      'Menyediakan Telur Ayam Kampung dan Telur Ayam Horn segar untuk kebutuhan rumah tangga maupun usaha kuliner.',
  },
  {
    icon: Package,
    title: 'DOC & Bibit Ayam KUB',
    description:
      'Mendukung peternak melalui penyediaan DOC Ayam KUB dan Bibit Ayam KUB yang siap dirawat sesuai jadwal ketersediaan.',
  },
  {
    icon: Warehouse,
    title: 'Daging Ayam Kampung & Pakan',
    description:
      'Menghadirkan Daging Ayam Kampung segar serta Pakan Ternak pilihan untuk menunjang pemeliharaan unggas harian.',
  },
];

const farmActivities = [
  {
    icon: Warehouse,
    title: 'Lingkungan & Fasilitas',
    description:
      'Kandang dirancang dengan ventilasi alami dan area yang rapi agar kegiatan pemeliharaan unggas berlangsung nyaman.',
  },
  {
    icon: Feather,
    title: 'Perawatan Unggas Harian',
    description:
      'Pengamatan rutin terhadap kondisi ayam, kebersihan area makan dan minum, serta kelayakan alas kandang.',
  },
  {
    icon: Egg,
    title: 'Penanganan Telur Segar',
    description:
      'Pengumpulan dan penataan Telur Ayam Kampung maupun Telur Ayam Horn secara teliti agar keutuhan cangkang terjaga.',
  },
  {
    icon: Thermometer,
    title: 'Penyediaan Pakan & Bibit KUB',
    description:
      'Mendukung peternak lokal melalui ketersediaan DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak.',
  },
];

const missions = [
  'Menghadirkan produk unggas berkualitas.',
  'Menyediakan beragam kebutuhan peternakan.',
  'Memberikan pelayanan yang profesional.',
  'Mendukung perkembangan usaha peternakan.',
];

export function AboutPage() {
  usePageSeo({
    title: 'Tentang Kami — AL SANDI FARM Toili',
    description:
      'Kenali profil, lingkungan peternakan, fokus usaha, visi, dan misi AL SANDI FARM di Toili, Kabupaten Banggai.',
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-forest-cta relative overflow-hidden text-[#FAF8F5]">
        <motion.img
          src={brandAssets.heroFarm}
          alt="Area peternakan unggas AL SANDI FARM"
          referrerPolicy="no-referrer"
          initial={{ scale: 1.06, opacity: 0.2 }}
          animate={{ scale: 1, opacity: 0.28 }}
          transition={{ duration: 0.9, ease: FARM_EASE }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Beranda', to: '/' }, { label: 'Tentang Kami' }]}
          />
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-tight tracking-tight">
            Tentang AL SANDI FARM
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#EAE5DA]/85 sm:text-base">
            Membangun kualitas produk unggas dan mendukung produktivitas kebutuhan peternakan di{' '}
            {siteConfig.location.full}.
          </p>
        </div>
        <WaveDivider variant="heroToAlabaster" className="relative z-10" />
      </section>

      {/* Introduction */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-md">
              <img
                src={brandAssets.pemilik}
                alt="Joko Purnomo, S.Pd., pimpinan AL SANDI FARM"
                className="aspect-[3/4] w-full rounded-2xl border border-[#1B3B2B]/10 object-cover object-top"
              />
              <figcaption className="mt-3 text-center text-sm font-medium text-[#1B3B2B]">
                Joko Purnomo, S.Pd. — Pimpinan AL SANDI FARM
              </figcaption>
            </figure>
          </div>

          <Reveal className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8C6A12]">Profil Usaha</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight text-[#1B3B2B]">
              {siteConfig.tagline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#222624]/85">
              AL SANDI FARM merupakan usaha peternakan yang berlokasi di Mansahang, Kecamatan Toili, Kabupaten Banggai, Sulawesi Tengah. Dipimpin oleh Joko Purnomo, S.Pd., AL SANDI FARM telah menjalankan usaha di bidang peternakan selama kurang lebih 10 tahun.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#222624]/85">
              Berdiri di atas lahan seluas 5.000 m², AL SANDI FARM terus mengembangkan kegiatan usaha peternakan serta penyediaan berbagai kebutuhan unggas, mulai dari telur ayam kampung, telur ayam horn, daging ayam kampung, DOC dan bibit ayam KUB, hingga pakan ternak.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#222624]/85">
              Bagi kami, peternakan bukan sekadar kegiatan usaha, tetapi juga bagian dari upaya membangun kemandirian ekonomi masyarakat. Karena itu, AL SANDI FARM secara rutin memberikan pendampingan dan berbagi pengetahuan kepada para petani dan peternak di lingkungan sekitar, agar mereka dapat mengembangkan usaha secara lebih baik dan berkelanjutan.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#222624]/85">
              Dengan pengalaman, semangat untuk terus berkembang, serta komitmen untuk tumbuh bersama masyarakat, AL SANDI FARM berupaya menjadi mitra terpercaya dalam mendukung kemajuan sektor pertanian dan peternakan di Kabupaten Banggai dan sekitarnya.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Farm Environment & Activities */}
      <section className="bg-[#EAE5DA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8C6A12]">Lingkungan &amp; Aktivitas</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#1B3B2B]">
              Gambaran Keseharian Peternakan
            </h2>
          </Reveal>

          <StaggerGroup
            stagger={0.07}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {farmActivities.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-[#1B3B2B]/10 bg-[#FAF8F5] p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE7] text-[#1B3B2B]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold text-[#1B3B2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B635E]">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Business Focus */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#8C6A12]">Fokus Usaha</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#1B3B2B]">
              Produk &amp; Layanan Utama
            </h2>
          </Reveal>

          <StaggerGroup
            stagger={0.07}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <StaggerItem
                  key={area.title}
                  className="flex flex-col rounded-2xl border border-[#1B3B2B]/10 bg-[#F3EFE7] p-7"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#1B3B2B]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#1B3B2B]">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B635E]">
                    {area.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#EAE5DA] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="rounded-3xl border border-[#1B3B2B]/10 bg-[#1B3B2B] p-8 text-[#FAF8F5] sm:p-10 lg:col-span-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B27] text-[#1B3B2B]">
              <Compass className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold text-[#FAF8F5]">Visi</h2>
            <p className="mt-4 text-base leading-relaxed text-[#EAE5DA]/85">
              Menjadi usaha peternakan dan penyedia kebutuhan peternakan yang dipercaya
              melalui kualitas produk dan pelayanan terbaik.
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-3xl border border-[#1B3B2B]/10 bg-[#FAF8F5] p-8 sm:p-10 lg:col-span-7"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE7] text-[#1B3B2B]">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold text-[#1B3B2B]">Misi</h2>
            <ul className="mt-5 space-y-3.5">
              {missions.map((mission) => (
                <li
                  key={mission}
                  className="flex items-start gap-3 border-b border-[#1B3B2B]/10 pb-3.5 text-base text-[#222624] last:border-b-0 last:pb-0"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B3B2B] text-[#C59B27]">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#8C6A12]">Dokumentasi</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#1B3B2B]">
                Galeri Peternakan
              </h2>
            </div>
            <Link
              to="/galeri"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B3B2B] hover:text-[#8C6A12] whitespace-nowrap"
            >
              <span>Lihat Selengkapnya</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-8">
            <GalleryGrid items={galleryItems.slice(0, 3)} columns="3" />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#EAE5DA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#1B3B2B]/10 bg-[#FAF8F5] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold text-[#1B3B2B] sm:text-3xl">
                Ingin menanyakan produk atau kerja sama?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5B635E] sm:text-base">
                Tim AL SANDI FARM siap membantu informasi ketersediaan Telur Ayam Kampung,
                Telur Ayam Horn, Daging Ayam Kampung, DOC/Bibit Ayam KUB, dan Pakan Ternak di
                Toili.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/produk"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#C59B27] px-6 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#AD851D] whitespace-nowrap"
              >
                Jelajahi Toko
              </Link>
              <Link
                to="/kontak"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#1B3B2B] px-6 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#254F3A] whitespace-nowrap"
              >
                Hubungi Kami
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
