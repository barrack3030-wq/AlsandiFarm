import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Category } from '../data/categories';
import { MediaFrame } from './MediaFrame';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link to={`/kategori/${category.slug}`} className="group flex h-full flex-col">
      <div className="overflow-hidden rounded-2xl border border-[#3B1B0D]/8 bg-[#FBF3E2]">
        <MediaFrame
          src={category.image}
          alt={category.imageAlt}
          illustrationKey={category.illustrationKey}
          imagePosition={category.imagePosition}
          label={category.name}
          className="aspect-[4/3] w-full"
          imgClassName="duration-700 group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="font-display text-base font-semibold leading-snug text-[#3B1B0D] transition-colors group-hover:text-[#B52A1D]">
          {category.name}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#66584E]">
          {category.shortDescription}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#3B1B0D] transition-colors group-hover:text-[#B52A1D]">
          <span>Jelajahi</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
