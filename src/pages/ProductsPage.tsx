import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, Search, ShoppingBag, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../components/CartContext';
import { FARM_EASE } from '../components/MotionPrimitives';
import { ProductCard } from '../components/ProductCard';
import { WaveDivider } from '../components/WaveDivider';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { cn, usePageSeo } from '../lib/utils';

type SortOption = 'name-asc' | 'name-desc';

export function ProductsPage() {
  usePageSeo({
    title: 'Toko Online & Katalog Produk — AL SANDI FARM Toili',
    description:
      'Belanja Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak dari AL SANDI FARM.',
  });

  const { totalQuantity, openCart } = useCart();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matched = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categorySlug === selectedCategory;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.shortDescription.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name, 'id');
      return b.name.localeCompare(a.name, 'id');
    });
  }, [query, selectedCategory, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSortBy('name-asc');
  };

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-20">
          <div>
            <Breadcrumbs
              tone="dark"
              items={[{ label: 'Beranda', to: '/' }, { label: 'Toko & Katalog Produk' }]}
            />
            <h1 className="mt-5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight">
              Toko &amp; Katalog Produk
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EAE5DA]/80 sm:text-base">
              Pilih produk untuk ditambahkan langsung ke keranjang, atau masukkan item yang
              memerlukan konfirmasi ketersediaan ke daftar pesanan WhatsApp Anda.
            </p>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#C59B27] px-6 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#AD851D] cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="tabular-nums">Keranjang ({totalQuantity})</span>
          </button>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Toolbar pencarian & urutkan */}
          <div className="flex flex-col gap-4 border-b border-[#1B3B2B]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B635E]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama produk atau deskripsi..."
                aria-label="Cari produk"
                className="min-h-[44px] w-full rounded-full border border-[#1B3B2B]/15 bg-[#FAF8F5] pl-10 pr-10 text-sm text-[#222624] placeholder:text-[#5B635E]/70 focus:border-[#1B3B2B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Hapus kata kunci"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#5B635E] hover:text-[#1B3B2B] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">

              <label className="inline-flex items-center gap-2 text-sm text-[#1B3B2B]">
                <ArrowUpDown className="h-4 w-4 shrink-0 text-[#5B635E]" />
                <span className="sr-only">Urutkan produk</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[42px] rounded-full border border-[#1B3B2B]/15 bg-[#FAF8F5] px-4 pr-8 text-sm font-medium text-[#1B3B2B] focus:border-[#1B3B2B] focus:outline-none cursor-pointer"
                >
                  <option value="name-asc">Nama A–Z</option>
                  <option value="name-desc">Nama Z–A</option>
                </select>
              </label>
            </div>
          </div>

          {/* Filter kategori */}
          <div className="mt-6 flex flex-wrap gap-6 border-b border-[#1B3B2B]/8" role="group" aria-label="Filter kategori">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'border-b pb-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer',
                selectedCategory === 'all'
                  ? 'border-[#1B3B2B] text-[#1B3B2B]'
                  : 'border-transparent text-[#5B635E] hover:text-[#1B3B2B]'
              )}
            >
              Semua Kategori
            </button>

            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                className={cn(
                  'border-b pb-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer',
                  selectedCategory === category.slug
                    ? 'border-[#1B3B2B] text-[#1B3B2B]'
                    : 'border-transparent text-[#5B635E] hover:text-[#1B3B2B]'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-[#5B635E] tabular-nums">
            Menampilkan <strong className="text-[#1B3B2B]">{filteredProducts.length}</strong>{' '}
            produk
          </p>

          {/* Grid produk atau empty state */}
          {filteredProducts.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(index * 0.04, 0.24),
                    ease: FARM_EASE,
                  }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-[#1B3B2B]/10 bg-[#F3EFE7] px-6 py-14 text-center">
              <h2 className="font-display text-xl font-semibold text-[#1B3B2B]">
                Produk tidak ditemukan
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#5B635E]">
                Tidak ada produk yang cocok dengan pencarian atau filter yang dipilih. Coba
                gunakan kata kunci lain atau tampilkan semua kategori.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#C59B27] px-6 text-sm font-semibold text-[#1B3B2B] transition-colors hover:bg-[#AD851D] cursor-pointer"
              >
                Reset Pencarian &amp; Filter
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
