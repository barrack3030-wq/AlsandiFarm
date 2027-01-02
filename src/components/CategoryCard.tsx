import { Link } from 'react-router-dom';
import type { Category } from '../data/categories';
import { MediaFrame } from './MediaFrame';

interface CategoryCardProps {
  category: Category;
}

// Kartu persegi: foto di atas dengan potongan bawah setengah lingkaran,
// alas bergradasi hijau tema (seperti header dan footer) bersudut bulat, dan nama kategori di tengah alas.
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      to={`/kategori/${category.slug}`}
      className="group @container relative mx-auto block aspect-square w-full max-w-xs transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[7%] rounded-[12%_12%_17%_17%/13%_13%_18%_18%] bg-linear-to-r from-[#12281D] via-[#1B3B2B] to-[#2E6147] shadow-md shadow-[#12281D]/15"
      />

      {/* Radius vertikal 82% dari tinggi 61% = setengah lebar, sehingga lengkungnya lingkaran utuh */}
      <div className="relative isolate aspect-[100/61] w-full overflow-hidden rounded-[0_0_50%_50%/0_0_82%_82%] bg-[#F3EFE7]">
        <MediaFrame
          src={category.image}
          alt={category.imageAlt}
          illustrationKey={category.illustrationKey}
          imagePosition={category.imagePosition}
          label={category.name}
          className="h-full w-full"
          imgClassName="duration-700 group-hover:scale-[1.04]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-[8%] top-[61%] flex items-center justify-center px-[8%]">
        <h3 className="text-center text-[7.5cqw] uppercase leading-tight text-white">
          {category.name}
        </h3>
      </div>
    </Link>
  );
}
