import type { Article } from '../data/articles';
import type { Category } from '../data/categories';
import type { Product } from '../data/products';

/** Judul dan deskripsi SEO. Dipakai halaman React dan skrip scripts/prerender.ts. */
export const pageSeo = {
  home: {
    path: '/',
    title: 'AL SANDI FARM — Telur, Ayam Kampung, DOC KUB & Pakan Ternak Toili',
    description:
      'AL SANDI FARM menghadirkan profil peternakan dan toko online Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak di Toili, Kabupaten Banggai.',
  },
  about: {
    path: '/tentang-kami',
    title: 'Tentang Kami — AL SANDI FARM Toili',
    description:
      'Kenali profil, lingkungan peternakan, fokus usaha, visi, dan misi AL SANDI FARM di Toili, Kabupaten Banggai.',
  },
  products: {
    path: '/produk',
    title: 'Toko Online & Katalog Produk — AL SANDI FARM Toili',
    description:
      'Belanja Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak dari AL SANDI FARM.',
  },
  gallery: {
    path: '/galeri',
    title: 'Galeri Peternakan — AL SANDI FARM Toili',
    description:
      'Lihat dokumentasi ayam kampung, bibit KUB, telur, dan aktivitas peternakan AL SANDI FARM di Toili.',
  },
  articles: {
    path: '/artikel',
    title: 'Artikel & Wawasan Peternakan — AL SANDI FARM',
    description:
      'Kumpulan artikel edukasi umum seputar pemilihan bibit ayam, perawatan ayam kampung, dan manajemen pakan ternak unggas.',
  },
  contact: {
    path: '/kontak',
    title: 'Kontak — AL SANDI FARM Toili, Banggai',
    description:
      'Hubungi AL SANDI FARM di Toili, Kabupaten Banggai untuk informasi Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak.',
  },
  cart: {
    path: '/keranjang',
    title: 'Keranjang Belanja — AL SANDI FARM',
    description:
      'Tinjau daftar belanja Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC/Bibit Ayam KUB, dan Pakan Ternak Anda.',
    noindex: true,
  },
  checkout: {
    path: '/checkout',
    title: 'Checkout WhatsApp — AL SANDI FARM',
    description:
      'Lengkapi data pengiriman dan lanjutkan konfirmasi pesanan produk AL SANDI FARM melalui WhatsApp.',
    noindex: true,
  },
};

export const productSeo = (product: Product) => ({
  title: `${product.name} — AL SANDI FARM`,
  description: product.shortDescription,
});

export const categorySeo = (category: Category) => ({
  title: `${category.name} — AL SANDI FARM Toili`,
  description: category.description,
});

export const articleSeo = (article: Article) => ({
  title: `${article.title} — AL SANDI FARM`,
  description: article.excerpt,
});
