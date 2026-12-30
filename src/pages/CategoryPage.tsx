import { categorySeo } from '../config/seo';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MediaFrame } from '../components/MediaFrame';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { WaveDivider } from '../components/WaveDivider';
import { categories, getCategoryBySlug } from '../data/categories';
import { getProductsByCategory } from '../data/products';
import { usePageSeo } from '../lib/utils';

export function CategoryPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug);
  const categoryProducts = category ? getProductsByCategory(category.slug) : [];

  usePageSeo(
    category
      ? categorySeo(category)
      : {
          title: 'Kategori Tidak Ditemukan — AL SANDI FARM',
          description: 'Kategori produk peternakan yang Anda cari tidak ditemukan di katalog AL SANDI FARM.',
          noindex: true,
        }
  );

  if (!category) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-[#1B3B2B]">
          Kategori tidak ditemukan
        </h1>
        <p className="mt-3 text-base text-[#5B635E]">
          Kategori produk yang Anda buka mungkin telah diubah atau tidak tersedia.
        </p>
        <Link
          to="/produk"
          className="mt-8 inline-flex min-h-[46px] items-center gap-2 bg-[#C59B27] px-6 py-2.5 text-sm font-bold text-[#1B3B2B] hover:bg-[#AD851D]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Katalog</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <Breadcrumbs
              tone="dark"
              items={[
                { label: 'Beranda', to: '/' },
                { label: 'Katalog', to: '/produk' },
                { label: category.name },
              ]}
            />
            <h1 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight">
              {category.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EAE5DA]/90">
              {category.description}
            </p>
            <div className="mt-7">
              <WhatsAppButton
                message={`Halo AL SANDI FARM, saya ingin bertanya mengenai ketersediaan produk pada kategori ${category.name}.`}
                label={`Tanya Kategori ${category.name}`}
                contextLabel={`Pertanyaan Kategori: ${category.name}`}
                variant="gold"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <MediaFrame
              src={category.image}
              alt={category.imageAlt}
              illustrationKey={category.illustrationKey}
              imagePosition={category.imagePosition}
              label={category.name}
              className="aspect-[4/3] w-full border border-[#EAE5DA]/20"
            />
          </div>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1B3B2B]/12 pb-6">
            <h2 className="font-display text-2xl font-semibold text-[#1B3B2B]">
              Daftar Produk — {category.name}
            </h2>
            <p className="text-sm text-[#5B635E] tabular-nums">
              {categoryProducts.length} produk
            </p>
          </div>

          {categoryProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {categoryProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-[#1B3B2B]/15 bg-[#F3EFE7] p-10 text-center">
              <p className="text-base font-semibold text-[#1B3B2B]">
                Belum ada produk pada kategori ini.
              </p>
              <p className="mt-2 text-sm text-[#5B635E]">
                Silakan hubungi kami via WhatsApp untuk menanyakan ketersediaan langsung.
              </p>
            </div>
          )}

          {/* Navigasi kategori lain */}
          <div className="mt-16 border-t border-[#1B3B2B]/12 pt-10">
            <h3 className="font-display text-lg font-bold text-[#1B3B2B]">
              Jelajahi Kategori Lainnya
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {categories
                .filter((item) => item.slug !== category.slug)
                .map((item) => (
                  <Link
                    key={item.slug}
                    to={`/kategori/${item.slug}`}
                    className="flex items-center justify-between border border-[#1B3B2B]/15 bg-[#F3EFE7] px-4 py-3 text-sm font-semibold text-[#1B3B2B] transition-colors hover:border-[#1B3B2B] hover:bg-[#EAE5DA]"
                  >
                    <span className="truncate">{item.name}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#1B3B2B]/60" />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
