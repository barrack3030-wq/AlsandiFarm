import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Article } from '../data/articles';
import { formatIndonesianDate } from '../lib/utils';
import { MediaFrame } from './MediaFrame';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/artikel/${article.slug}`}
        className="block overflow-hidden rounded-2xl border border-[#3B1B0D]/8 bg-[#FBF3E2]"
      >
        <MediaFrame
          src={article.image}
          alt={article.imageAlt}
          illustrationKey="poultry"
          imagePosition={article.imagePosition}
          className="aspect-[16/10] w-full"
          imgClassName="duration-700 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#66584E]">
          <span className="font-medium text-[#B52A1D]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.publishedAt}>
            {formatIndonesianDate(article.publishedAt)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-[#3B1B0D]">
          <Link
            to={`/artikel/${article.slug}`}
            className="transition-colors hover:text-[#B52A1D]"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#66584E] line-clamp-2">
          {article.excerpt}
        </p>

        <div className="mt-4">
          <Link
            to={`/artikel/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3B1B0D] transition-colors hover:text-[#B52A1D]"
          >
            <span>Baca Artikel</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
