import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSeo } from '../lib/utils';

export function NotFoundPage() {
  usePageSeo({
    title: 'Halaman Tidak Ditemukan — AL SANDI FARM',
    description: 'Halaman yang Anda tuju tidak ditemukan pada website AL SANDI FARM.',
    noindex: true,
  });

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="font-display text-sm font-bold tabular-nums text-[#8C6A12]">404</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-[#1B3B2B] sm:text-4xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-4 max-w-md text-base text-[#5B635E]">
        Maaf, alamat halaman yang Anda tuju tidak tersedia. Silakan kembali ke beranda atau
        jelajahi katalog produk kami.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[46px] items-center gap-2 bg-[#C59B27] px-6 py-2.5 text-sm font-bold text-[#1B3B2B] transition-colors hover:bg-[#AD851D]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Beranda</span>
        </Link>
        <Link
          to="/produk"
          className="inline-flex min-h-[46px] items-center bg-[#1B3B2B] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#254F3A]"
        >
          Lihat Katalog
        </Link>
      </div>
    </section>
  );
}
