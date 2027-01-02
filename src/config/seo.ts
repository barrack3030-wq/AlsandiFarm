import type { Article } from '../data/articles';
import type { Category } from '../data/categories';
import type { Product } from '../data/products';

/** Judul dan deskripsi SEO. Dipakai halaman React dan skrip scripts/prerender.ts. */
export const pageSeo = {
  home: {
    path: '/',
    title: 'AL SANDI FARM — Peternakan Ayam KUB di Toili, Banggai',
    description:
      'Peternakan ayam di Mansahang, Toili, Kabupaten Banggai, Sulawesi Tengah. Jual telur ayam kampung dan horn, DOC dan bibit ayam KUB, serta pakan ternak.',
  },
  about: {
    path: '/tentang-kami',
    title: 'Tentang AL SANDI FARM — Peternakan Ayam Mansahang, Toili',
    description:
      'Kenali profil, lingkungan peternakan, fokus usaha, visi, dan misi AL SANDI FARM di Toili, Kabupaten Banggai.',
  },
  products: {
    path: '/produk',
    title: 'Jual Telur, DOC Ayam KUB & Pakan Ternak di Banggai',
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
    title: 'Kontak AL SANDI FARM — Peternakan Ayam Toili, Banggai',
    description:
      'Hubungi AL SANDI FARM di Toili, Kabupaten Banggai untuk informasi Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak.',
  },
  delivery: {
    path: '/area-pengiriman',
    title: 'Pengiriman DOC KUB, Telur & Pakan se-Sulawesi Tengah',
    description:
      'AL SANDI FARM di Toili, Banggai melayani pesanan DOC dan bibit ayam KUB, telur, dan pakan ternak untuk Luwuk, Palu, Morowali, Poso, dan seluruh Sulawesi Tengah.',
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
  title: `Jual ${product.name} di Toili, Banggai — AL SANDI FARM`,
  description: `${product.shortDescription} Pesan via WhatsApp ke AL SANDI FARM, Toili, Banggai.`,
});

export const categorySeo = (category: Category) => ({
  title: `${category.name} di Toili, Banggai — AL SANDI FARM`,
  description: category.description,
});

export const articleSeo = (article: Article) => ({
  title: article.seoTitle || `${article.title} — AL SANDI FARM`,
  description: article.excerpt,
});
