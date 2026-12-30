import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { CategoryCard } from '../components/CategoryCard';
import {
  FARM_EASE,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ProductCard } from '../components/ProductCard';
import { WaveDivider } from '../components/WaveDivider';
import { useWhatsApp } from '../components/WhatsAppContext';
import { brandAssets, siteConfig } from '../config/site';
import { articles } from '../data/articles';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { cn, usePageSeo } from '../lib/utils';

const heroSlides = [
  {
    id: 'farm',
    eyebrow: 'Toili · Kabupaten Banggai',
    headline: 'Kualitas Terbaik untuk Peternakan Anda.',
    subheadline:
      'AL SANDI FARM menghadirkan Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak.',
    image: brandAssets.heroFarm,
    alt: 'Kandang ayam terbuka AL SANDI FARM pada pagi hari',
    ctaLabel: 'Lihat Katalog',
    ctaTo: '/produk',
    secondaryLabel: 'Tentang Kami',
    secondaryTo: '/tentang-kami',
  },
  {
    id: 'eggs',
    eyebrow: 'Telur Segar Pilihan',
    headline: 'Segar dari Kandang, Terjaga Setiap Hari.',
    subheadline:
      'Pilihan Telur Ayam Kampung dan Telur Ayam Horn untuk kebutuhan dapur keluarga maupun usaha kuliner di Toili.',
    image: brandAssets.telurHorn,
    alt: 'Telur ayam segar tersusun rapi pada wadah keramik',
    ctaLabel: 'Lihat Telur Segar',
    ctaTo: '/kategori/telur-segar',
    secondaryLabel: 'Hubungi Kami',
    secondaryTo: '/kontak',
  },
  {
    id: 'kub',
    eyebrow: 'DOC & Bibit Ayam KUB',
    headline: 'Awal Budidaya yang Sehat dan Terarah.',
    subheadline:
      'Mendukung peternak lokal melalui ketersediaan DOC Ayam KUB, Bibit Ayam KUB, serta Pakan Ternak bernutrisi.',
    image: brandAssets.docKub,
    alt: 'DOC Ayam KUB sehat dalam kotak pemeliharaan kayu yang bersih',
    ctaLabel: 'Lihat DOC & Bibit',
    ctaTo: '/kategori/doc-dan-bibit-kub',
    secondaryLabel: 'Lihat Pakan Ternak',
    secondaryTo: '/kategori/pakan-ternak',
  },
];

const standards = [
  {
    number: '01',
    title: 'Kebersihan & Perawatan Terjaga',
    description:
      'Lingkungan pemeliharaan dan penataan produk diperhatikan secara rutin agar tetap layak bagi pelanggan.',
  },
  {
    number: '02',
    title: 'Enam Produk Fokus Utama',
    description:
      'Berkonsentrasi penuh pada Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC KUB, Bibit KUB, dan Pakan Ternak.',
  },
  {
    number: '03',
    title: 'Pemesanan Praktis & Jelas',
    description:
      'Pemilihan kuantitas nomor, estimasi subtotal, dan konfirmasi ketersediaan berlangsung rapi melalui WhatsApp.',
  },
  {
    number: '04',
    title: 'Berbasis di Toili, Banggai',
    description:
      'Melayani kebutuhan rumah tangga, usaha kuliner, serta peternak di wilayah Sulawesi Tengah.',
  },
];

export function HomePage() {
  usePageSeo({
    title: 'AL SANDI FARM — Telur, Ayam Kampung, DOC KUB & Pakan Ternak Toili',
    description:
      'AL SANDI FARM menghadirkan profil peternakan dan toko online Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak di Toili, Kabupaten Banggai.',
  });

  const { openWhatsApp } = useWhatsApp();
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];

  const displayedProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((item) => item.categorySlug === selectedCategory);
  }, [selectedCategory]);

  const prevSlide = () =>
    setActiveSlide((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setActiveSlide((c) => (c + 1) % heroSlides.length);

  return (
    <>
      {/* 1. CINEMATIC EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[#12281D] text-[#FAF8F5]">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.alt}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0.3, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.3, scale: 1.01 }}
            transition={{ duration: 0.9, ease: FARM_EASE }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12281D]/88 via-[#12281D]/58 to-[#12281D]/25"
        />

        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-between px-5 pb-24 pt-24 sm:px-8 sm:pb-28 lg:min-h-[86vh] lg:pb-36 lg:pt-32">
          <div className="my-auto max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: FARM_EASE }}
              >
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C59B27]">
                  {currentSlide.eyebrow}
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#FAF8F5]">
                  {currentSlide.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EAE5DA]/88 sm:text-[17px]">
                  {currentSlide.subheadline}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <Link
                    to={currentSlide.ctaTo}
                    className="bg-gold-gradient inline-flex h-12 items-center justify-center rounded-full px-7 text-sm font-semibold text-[#12281D] shadow-md transition-all duration-200 hover:shadow-lg whitespace-nowrap"
                  >
                    {currentSlide.ctaLabel}
                  </Link>
                  <Link
                    to={currentSlide.secondaryTo}
                    className="group inline-flex items-center gap-2 border-b border-[#EAE5DA]/45 pb-1 text-sm font-medium text-[#FAF8F5] transition-colors hover:border-[#C59B27] hover:text-[#C59B27] whitespace-nowrap"
                  >
                    <span>{currentSlide.secondaryLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimalist Slide Controls */}
          <div className="mt-16 flex items-center justify-between border-t border-[#EAE5DA]/15 pt-6">
            <div className="flex items-center gap-2.5">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Tampilkan slide ${idx + 1}: ${slide.eyebrow}`}
                  className="py-1.5 cursor-pointer"
                >
                  <span
                    className={cn(
                      'block h-[2px] transition-all duration-300',
                      activeSlide === idx
                        ? 'w-10 bg-[#C59B27]'
                        : 'w-5 bg-[#EAE5DA]/35 hover:bg-[#EAE5DA]/70'
                    )}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Slide sebelumnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DA]/25 text-[#FAF8F5] transition-colors hover:border-[#C59B27] hover:text-[#C59B27] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Slide berikutnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE5DA]/25 text-[#FAF8F5] transition-colors hover:border-[#C59B27] hover:text-[#C59B27] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Smooth gradient wave from hero photo into warm alabaster */}
        <WaveDivider variant="heroToAlabaster" className="absolute inset-x-0 bottom-0 z-10" />
      </section>

      {/* 2. EDITORIAL BRAND STATEMENT */}
      <section className="bg-alabaster-gradient py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8C6A12]">
              Tentang Kami
            </p>
            <h2 className="text-forest-gradient mt-4 font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-[1.15]">
              Peternakan modern yang berfokus pada ketenangan, mutu, dan kejelasan.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#5B635E]">
              AL SANDI FARM berlokasi di {siteConfig.location.full}. Kami hadir dengan pendekatan
              sederhana dan jujur: menghadirkan produk unggas pilihan serta pakan ternak dalam
              pelayanan yang rapi dan mudah diakses.
            </p>
            <div className="mt-8">
              <Link
                to="/tentang-kami"
                className="group inline-flex items-center gap-2 border-b border-[#1B3B2B]/35 pb-1 text-sm font-medium text-[#1B3B2B] transition-colors hover:border-[#8C6A12] hover:text-[#8C6A12]"
              >
                <span>Profil Lengkap</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#1B3B2B]/8 bg-[#F3EFE7]">
              <img
                src={brandAssets.ayamKampung}
                alt="Ayam kampung dan bibit ayam KUB di AL SANDI FARM"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <WaveDivider variant="alabasterToCream" />

      {/* 3. CATEGORIES — QUIET 4-COLUMN EDITORIAL STRIP */}
      <section className="bg-cream-gradient py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8C6A12]">
                Kategori Produk
              </p>
              <h2 className="text-forest-gradient mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight">
                Empat lini utama kami
              </h2>
            </div>
            <Link
              to="/produk"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] transition-colors hover:text-[#8C6A12] whitespace-nowrap"
            >
              <span>Semua Produk</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <StaggerGroup
            stagger={0.06}
            className="mt-12 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {categories.map((category) => (
              <StaggerItem key={category.slug}>
                <CategoryCard category={category} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <WaveDivider variant="creamToAlabaster" />

      {/* 4. ONLINE STORE — 6 UNIQUE-PHOTO PRODUCTS */}
      <section id="toko-online" className="bg-alabaster-gradient py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 border-b border-[#1B3B2B]/10 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8C6A12]">
                Katalog &amp; Toko
              </p>
              <h2 className="text-forest-gradient mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight">
                Pilihan produk unggas &amp; pakan
              </h2>
            </div>

            {/* Minimal underline filter navigation */}
            <div
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
              role="group"
              aria-label="Filter kategori produk"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={cn(
                  'border-b pb-1.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer',
                  selectedCategory === 'all'
                    ? 'border-[#1B3B2B] text-[#1B3B2B]'
                    : 'border-transparent text-[#5B635E] hover:text-[#1B3B2B]'
                )}
              >
                Semua ({products.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    'border-b pb-1.5 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer',
                    selectedCategory === cat.slug
                      ? 'border-[#1B3B2B] text-[#1B3B2B]'
                      : 'border-transparent text-[#5B635E] hover:text-[#1B3B2B]'
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {displayedProducts.map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: FARM_EASE }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <p className="mt-12 border-t border-[#1B3B2B]/10 pt-5 text-xs leading-relaxed text-[#5B635E]">
            Catatan: Harga bertanda &ldquo;Harga contoh&rdquo; adalah data demonstrasi untuk
            menguji fitur kuantitas nomor dan keranjang. Harga resmi serta ketersediaan dikonfirmasi
            melalui WhatsApp.
          </p>
        </div>
      </section>

      <WaveDivider variant="alabasterToCream" />

      {/* 5. STANDARDS — MINIMAL 4-COLUMN HAIRLINE GRID */}
      <section className="bg-cream-gradient py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8C6A12]">
              Prinsip Kerja
            </p>
            <h2 className="text-forest-gradient mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight">
              Mengapa pelanggan memilih AL SANDI FARM
            </h2>
          </Reveal>

          <StaggerGroup
            stagger={0.06}
            className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {standards.map((item) => (
              <StaggerItem
                key={item.number}
                className="border-t border-[#1B3B2B]/20 pt-6"
              >
                <span className="font-display text-xs font-semibold tabular-nums text-[#8C6A12]">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[#1B3B2B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B635E]">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <WaveDivider variant="creamToAlabaster" />

      {/* 6. EDITORIAL JOURNAL — 2-COLUMN CALM GRID */}
      <section className="bg-[#FAF8F5] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#8C6A12]">
                Jurnal &amp; Edukasi
              </p>
              <h2 className="text-forest-gradient mt-3 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-semibold leading-tight">
                Wawasan peternakan
              </h2>
            </div>
            <Link
              to="/artikel"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] transition-colors hover:text-[#8C6A12] whitespace-nowrap"
            >
              <span>Semua Artikel</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <StaggerGroup
            stagger={0.08}
            className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2"
          >
            {articles.slice(0, 2).map((article) => (
              <StaggerItem key={article.slug}>
                <ArticleCard article={article} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 7. QUIET CORPORATE CTA */}
      <section className="bg-[#FAF8F5] pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="bg-forest-cta flex flex-col items-start justify-between gap-8 rounded-3xl px-8 py-14 text-[#FAF8F5] shadow-xl shadow-[#12281D]/15 sm:px-14 sm:py-16 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C59B27]">
                {siteConfig.location.short}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.15] text-[#FAF8F5]">
                Butuh informasi produk atau ketersediaan stok hari ini?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#EAE5DA]/80 sm:text-[15px]">
                Tim kami siap melayani pertanyaan dan pemesanan langsung melalui WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <button
                type="button"
                onClick={() => openWhatsApp(undefined, 'Konsultasi AL SANDI FARM')}
                className="bg-gold-gradient inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-[#12281D] shadow-md transition-all hover:shadow-lg whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Hubungi via WhatsApp</span>
              </button>
              <Link
                to="/produk"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#EAE5DA]/30 px-7 text-sm font-medium text-[#FAF8F5] transition-colors hover:border-[#C59B27] hover:text-[#C59B27] whitespace-nowrap"
              >
                Buka Katalog
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
