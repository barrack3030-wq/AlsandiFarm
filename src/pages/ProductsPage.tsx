import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, Search, ShoppingBag, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useCart } from '../components/CartContext';
import { FARM_EASE } from '../components/MotionPrimitives';
import { ProductCard } from '../components/ProductCard';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { cn, usePageSeo } from '../lib/utils';

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';
type PurchaseFilter = 'all' | 'direct_cart' | 'inquiry_only';

export function ProductsPage() {
  usePageSeo({
    title: 'Toko Online & Katalog Produk — AL SANDI FARM Toili',
    description:
      'Belanja Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak dari AL SANDI FARM.',
  });

  const { totalQuantity, openCart } = useCart();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [purchaseFilter, setPurchaseFilter] = useState<PurchaseFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matched = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.categorySlug === selectedCategory;
      const matchesMode =
        purchaseFilter === 'all' || item.purchaseMode === purchaseFilter;
      const matchesQuery =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.shortDescription.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized);
      return matchesCategory && matchesMode && matchesQuery;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name, 'id');
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name, 'id');
      const priceA = a.price ?? Number.MAX_SAFE_INTEGER;
      const priceB = b.price ?? Number.MAX_SAFE_INTEGER;
      if (sortBy === 'price-asc') return priceA - priceB;
      const descA = a.price ?? -1;
      const descB = b.price ?? -1;
      return descB - descA;
    });
  }, [query, selectedCategory, purchaseFilter, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setPurchaseFilter('all');
    setSortBy('name-asc');
  };

  return (
    <>
      <section className="bg-[#3B1B0D] text-[#FFFDF8]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-20">
          <div>
            <Breadcrumbs
              tone="dark"
              items={[{ label: 'Beranda', to: '/' }, { label: 'Toko & Katalog Produk' }]}
            />
            <h1 className="mt-5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight">
              Toko &amp; Katalog Produk
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F7E8C8]/80 sm:text-base">
              Pilih produk untuk ditambahkan langsung ke keranjang, atau masukkan item yang
              memerlukan konfirmasi harga ke daftar pesanan WhatsApp Anda.
            </p>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#F2A900] px-6 text-sm font-semibold text-[#3B1B0D] transition-colors hover:bg-[#D99500] cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="tabular-nums">Keranjang ({totalQuantity})</span>
          </button>
        </div>
      </section>

      <section className="bg-[#FFFDF8] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Toolbar pencarian & urutkan */}
          <div className="flex flex-col gap-4 border-b border-[#3B1B0D]/12 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66584E]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama produk atau deskripsi..."
                aria-label="Cari produk"
                className="min-h-[44px] w-full rounded-full border border-[#3B1B0D]/15 bg-[#FFFDF8] pl-10 pr-10 text-sm text-[#29231F] placeholder:text-[#66584E]/70 focus:border-[#3B1B0D] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Hapus kata kunci"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#66584E] hover:text-[#3B1B0D] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
              {/* Filter jenis pembelian */}
              <div
                className="inline-flex rounded-full border border-[#3B1B0D]/12 bg-[#FBF3E2] p-1"
                role="group"
                aria-label="Filter ketersediaan pembelian"
              >
                {(
                  [
                    { key: 'all', label: 'Semua' },
                    { key: 'direct_cart', label: 'Pesan Langsung' },
                    { key: 'inquiry_only', label: 'Konfirmasi Harga' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setPurchaseFilter(tab.key)}
                    className={cn(
                      'min-h-[34px] rounded-full px-3.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                      purchaseFilter === tab.key
                        ? 'bg-[#3B1B0D] text-[#FFFDF8]'
                        : 'text-[#3B1B0D] hover:bg-[#F7E8C8]'
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-[#3B1B0D]">
                <ArrowUpDown className="h-4 w-4 shrink-0 text-[#66584E]" />
                <span className="sr-only">Urutkan produk</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[42px] rounded-full border border-[#3B1B0D]/15 bg-[#FFFDF8] px-4 pr-8 text-sm font-medium text-[#3B1B0D] focus:border-[#3B1B0D] focus:outline-none cursor-pointer"
                >
                  <option value="name-asc">Nama A–Z</option>
                  <option value="name-desc">Nama Z–A</option>
                  <option value="price-asc">Harga Terendah</option>
                  <option value="price-desc">Harga Tertinggi</option>
                </select>
              </label>
            </div>
          </div>

          {/* Filter kategori */}
          <div className="mt-6 flex flex-wrap gap-6 border-b border-[#3B1B0D]/8" role="group" aria-label="Filter kategori">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={cn(
                'border-b pb-3 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer',
                selectedCategory === 'all'
                  ? 'border-[#3B1B0D] text-[#3B1B0D]'
                  : 'border-transparent text-[#66584E] hover:text-[#3B1B0D]'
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
                    ? 'border-[#3B1B0D] text-[#3B1B0D]'
                    : 'border-transparent text-[#66584E] hover:text-[#3B1B0D]'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          <p className="mt-6 text-sm text-[#66584E] tabular-nums">
            Menampilkan <strong className="text-[#3B1B0D]">{filteredProducts.length}</strong>{' '}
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
            <div className="mt-10 rounded-2xl border border-[#3B1B0D]/10 bg-[#FBF3E2] px-6 py-14 text-center">
              <h2 className="font-display text-xl font-semibold text-[#3B1B0D]">
                Produk tidak ditemukan
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#66584E]">
                Tidak ada produk yang cocok dengan pencarian atau filter yang dipilih. Coba
                gunakan kata kunci lain atau tampilkan semua kategori.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#F2A900] px-6 text-sm font-semibold text-[#3B1B0D] transition-colors hover:bg-[#D99500] cursor-pointer"
              >
                Reset Pencarian &amp; Filter
              </button>
            </div>
          )}

          {/* Informasi transparansi katalog contoh */}
          <div className="mt-14 rounded-2xl border border-[#3B1B0D]/10 bg-[#FBF3E2]/65 p-5 text-xs leading-relaxed text-[#66584E] sm:text-sm">
            <strong className="text-[#3B1B0D]">Transparansi Harga &amp; Stok:</strong> Semua item dan harga bertanda{' '}
            <em>Harga contoh</em> pada katalog ini merupakan data demonstrasi sementara yang
            disimpan di{' '}
            <code className="rounded bg-[#FFFDF8] px-1.5 py-0.5 text-xs text-[#3B1B0D]">
              src/data/products.ts
            </code>
            . Silakan perbarui sesuai stok dan harga resmi Anda sebelum dipublikasikan.
          </div>
        </div>
      </section>
    </>
  );
}
