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
import {
  FARM_EASE,
  ParallaxFrame,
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
      <section className="relative overflow-hidden bg-[#3B1B0D] text-[#FFFDF8]">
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
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F7E8C8]/85 sm:text-base">
            Membangun kualitas produk unggas dan mendukung produktivitas kebutuhan peternakan di{' '}
            {siteConfig.location.full}.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-[#FFFDF8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-5">
            <ParallaxFrame
              src={brandAssets.telurSegar}
              alt="Telur segar dari AL SANDI FARM"
              className="h-full min-h-[300px] rounded-2xl border border-[#3B1B0D]/10"
            />
          </div>

          <Reveal className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B52A1D]">Profil Usaha</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight text-[#3B1B0D]">
              {siteConfig.tagline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#29231F]/85">
              AL SANDI FARM merupakan usaha yang bergerak dalam bidang peternakan unggas dan
              penyediaan berbagai kebutuhan peternakan. Berlokasi di Toili, Kabupaten Banggai,
              AL SANDI FARM hadir untuk mendukung kebutuhan produk unggas dan perlengkapan
              peternakan.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#29231F]/85">
              Melalui penggabungan profil peternakan dan katalog toko online, kami berupaya
              memberikan informasi produk yang jelas, pelayanan komunikasi yang mudah
              dijangkau, serta alur pemesanan yang praktis melalui WhatsApp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Farm Environment & Activities */}
      <section className="bg-[#F7E8C8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B52A1D]">Lingkungan &amp; Aktivitas</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#3B1B0D]">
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
                  className="flex flex-col rounded-2xl border border-[#3B1B0D]/10 bg-[#FFFDF8] p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF3E2] text-[#3B1B0D]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold text-[#3B1B0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#66584E]">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Business Focus */}
      <section className="bg-[#FFFDF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#B52A1D]">Fokus Usaha</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#3B1B0D]">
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
                  className="flex flex-col rounded-2xl border border-[#3B1B0D]/10 bg-[#FBF3E2] p-7"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFDF8] text-[#3B1B0D]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#3B1B0D]">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#66584E]">
                    {area.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F7E8C8] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="rounded-3xl border border-[#3B1B0D]/10 bg-[#3B1B0D] p-8 text-[#FFFDF8] sm:p-10 lg:col-span-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2A900] text-[#3B1B0D]">
              <Compass className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold text-[#FFFDF8]">Visi</h2>
            <p className="mt-4 text-base leading-relaxed text-[#F7E8C8]/85">
              Menjadi usaha peternakan dan penyedia kebutuhan peternakan yang dipercaya
              melalui kualitas produk dan pelayanan terbaik.
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-3xl border border-[#3B1B0D]/10 bg-[#FFFDF8] p-8 sm:p-10 lg:col-span-7"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FBF3E2] text-[#3B1B0D]">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold text-[#3B1B0D]">Misi</h2>
            <ul className="mt-5 space-y-3.5">
              {missions.map((mission) => (
                <li
                  key={mission}
                  className="flex items-start gap-3 border-b border-[#3B1B0D]/10 pb-3.5 text-base text-[#29231F] last:border-b-0 last:pb-0"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3B1B0D] text-[#F2A900]">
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
      <section className="bg-[#FFFDF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#B52A1D]">Dokumentasi</p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold text-[#3B1B0D]">
                Galeri Peternakan
              </h2>
            </div>
            <Link
              to="/galeri"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#3B1B0D] hover:text-[#B52A1D] whitespace-nowrap"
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
      <section className="bg-[#F7E8C8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#3B1B0D]/10 bg-[#FFFDF8] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold text-[#3B1B0D] sm:text-3xl">
                Ingin menanyakan produk atau kerja sama?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#66584E] sm:text-base">
                Tim AL SANDI FARM siap membantu informasi ketersediaan Telur Ayam Kampung,
                Telur Ayam Horn, Daging Ayam Kampung, DOC/Bibit Ayam KUB, dan Pakan Ternak di
                Toili.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/produk"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#F2A900] px-6 text-sm font-semibold text-[#3B1B0D] transition-colors hover:bg-[#D99500] whitespace-nowrap"
              >
                Jelajahi Toko
              </Link>
              <Link
                to="/kontak"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#3B1B0D] px-6 text-sm font-medium text-[#FFFDF8] transition-colors hover:bg-[#5A2E1A] whitespace-nowrap"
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
