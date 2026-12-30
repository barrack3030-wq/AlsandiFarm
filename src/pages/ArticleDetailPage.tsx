import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { getArticleBySlug, getRelatedArticles } from '../data/articles';
import { formatIndonesianDate, usePageSeo } from '../lib/utils';

export function ArticleDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug);
  const related = article ? getRelatedArticles(article, 2) : [];

  usePageSeo({
    title: article
      ? `${article.title} — AL SANDI FARM`
      : 'Artikel Tidak Ditemukan — AL SANDI FARM',
    description:
      article?.excerpt ?? 'Artikel yang Anda cari tidak ditemukan di AL SANDI FARM.',
  });

  if (!article) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-[#3B1B0D]">
          Artikel tidak ditemukan
        </h1>
        <p className="mt-3 text-base text-[#66584E]">
          Artikel yang Anda buka mungkin telah diubah atau tidak tersedia.
        </p>
        <Link
          to="/artikel"
          className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F2A900] px-7 py-2.5 text-sm font-bold text-[#3B1B0D] transition-colors hover:bg-[#D99500]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Artikel</span>
        </Link>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-[#3B1B0D]/10 bg-[#FBF3E2] py-5">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Beranda', to: '/' },
              { label: 'Artikel', to: '/artikel' },
              { label: article.title },
            ]}
          />
        </div>
      </section>

      <article className="bg-[#FFFDF8] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <header>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#66584E]">
              <span className="font-semibold text-[#B52A1D]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedAt}>
                {formatIndonesianDate(article.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="mt-3 font-display text-[clamp(1.85rem,3.6vw,2.85rem)] font-semibold leading-tight text-[#3B1B0D]">
              {article.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-[#5A2E1A]">{article.excerpt}</p>
          </header>

          <figure className="mt-8 overflow-hidden rounded-[28px] border border-[#3B1B0D]/12 bg-[#F7E8C8] sm:rounded-[40px]">
            <img
              src={article.image}
              alt={article.imageAlt}
              referrerPolicy="no-referrer"
              className={`aspect-[16/9] w-full object-cover ${article.imagePosition ?? 'object-center'}`}
            />
          </figure>

          <div className="mt-10 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-bold text-[#3B1B0D] sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-base leading-[1.75] text-[#29231F]">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-6 text-[#29231F]/90">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-[28px] border border-[#3B1B0D]/15 bg-[#FBF3E2] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:rounded-[36px] sm:p-8">
            <p className="text-sm leading-relaxed text-[#29231F]">
              Artikel ini merupakan informasi edukatif umum seputar peternakan. Jika Anda ingin
              menanyakan produk atau kebutuhan kandang, silakan hubungi kami.
            </p>
            <div className="mt-4 shrink-0 sm:mt-0">
              <WhatsAppButton
                message={`Halo AL SANDI FARM, saya baru membaca artikel "${article.title}" dan ingin bertanya mengenai produk terkait.`}
                label="Hubungi via WhatsApp"
                contextLabel="Konsultasi Artikel"
                variant="gold"
              />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-[#F7E8C8] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[#3B1B0D]">
              Artikel Terkait
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:gap-14">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
