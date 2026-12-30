import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WaveDivider } from '../components/WaveDivider';
import { articles, getArticleCategories } from '../data/articles';
import { cn, usePageSeo } from '../lib/utils';

export function ArticlesPage() {
  usePageSeo({
    title: 'Artikel & Wawasan Peternakan — AL SANDI FARM',
    description:
      'Kumpulan artikel edukasi umum seputar pemilihan bibit ayam, perawatan ayam kampung, dan manajemen pakan ternak unggas.',
  });

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const articleCategories = useMemo(() => ['Semua', ...getArticleCategories()], []);

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articles.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        item.title.toLowerCase().includes(normalized) ||
        item.excerpt.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <>
      <section className="bg-forest-cta text-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <Breadcrumbs
            tone="dark"
            items={[{ label: 'Beranda', to: '/' }, { label: 'Artikel' }]}
          />
          <h1 className="mt-5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight">
            Wawasan Peternakan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#EAE5DA]/80 sm:text-base">
            Informasi edukatif umum untuk membantu peternak memahami dasar-dasar pembibitan,
            pemeliharaan ayam kampung, dan pengelolaan pakan.
          </p>
        </div>
        <WaveDivider variant="heroToAlabaster" />
      </section>

      <section className="bg-[#FAF8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-[#1B3B2B]/12 pb-8 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B635E]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari artikel..."
                aria-label="Cari artikel"
                className="min-h-[46px] w-full rounded-full border border-[#1B3B2B]/20 bg-[#FAF8F5] pl-11 pr-10 text-sm text-[#222624] placeholder:text-[#5B635E]/70 focus:border-[#1B3B2B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5B635E] hover:text-[#1B3B2B]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori artikel">
              {articleCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'min-h-[40px] rounded-full border px-5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:text-sm',
                    selectedCategory === category
                      ? 'border-[#1B3B2B] bg-[#1B3B2B] text-[#FAF8F5]'
                      : 'border-[#1B3B2B]/18 bg-[#F3EFE7] text-[#1B3B2B] hover:border-[#1B3B2B]'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-[#1B3B2B]/10 bg-[#F3EFE7] px-6 py-14 text-center">
              <h2 className="font-display text-xl font-semibold text-[#1B3B2B]">
                Artikel tidak ditemukan
              </h2>
              <p className="mt-2 text-sm text-[#5B635E]">
                Tidak ada artikel yang sesuai dengan pencarian Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('Semua');
                }}
                className="mt-6 inline-flex h-11 items-center rounded-full bg-[#C59B27] px-7 text-sm font-semibold text-[#1B3B2B] hover:bg-[#AD851D] cursor-pointer"
              >
                Tampilkan Semua Artikel
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
