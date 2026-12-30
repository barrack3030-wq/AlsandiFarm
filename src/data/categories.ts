import { brandAssets } from '../config/site';

export type IllustrationKey =
  | 'poultry'
  | 'eggs'
  | 'chick'
  | 'feed'
  | 'coop'
  | 'incubator'
  | 'nutrition'
  | 'supplies';

export interface Category {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  illustrationKey: IllustrationKey;
}

/**
 * DATA KATEGORI PRODUK AL SANDI FARM
 * Fokus hanya pada 4 kategori utama sesuai produk resmi yang dijual.
 */
export const categories: Category[] = [
  {
    slug: 'telur-segar',
    name: 'Telur Segar',
    shortDescription: 'Telur Ayam Kampung dan Telur Ayam Horn segar pilihan untuk kebutuhan Anda.',
    description:
      'Menyediakan pilihan Telur Ayam Kampung dan Telur Ayam Horn segar dari peternakan AL SANDI FARM di Toili.',
    image: brandAssets.telurSegar,
    imageAlt: 'Telur ayam kampung dan telur ayam horn segar dalam keranjang bambu',
    imagePosition: 'object-center',
    illustrationKey: 'eggs',
  },
  {
    slug: 'doc-dan-bibit-kub',
    name: 'DOC & Bibit Ayam KUB',
    shortDescription: 'DOC Ayam KUB dan Bibit Ayam KUB sehat untuk memulai budidaya ternak.',
    description:
      'Pilihan DOC Ayam KUB dan Bibit Ayam KUB bagi peternak yang ingin memulai atau mengembangkan pemeliharaan ayam kampung unggul.',
    image: brandAssets.docKub,
    imageAlt: 'DOC dan bibit ayam KUB sehat di area pemeliharaan bersih',
    imagePosition: 'object-center',
    illustrationKey: 'chick',
  },
  {
    slug: 'daging-ayam-kampung',
    name: 'Daging Ayam Kampung',
    shortDescription: 'Daging Ayam Kampung segar pilihan untuk konsumsi rumah tangga dan usaha kuliner.',
    description:
      'Daging Ayam Kampung segar untuk kebutuhan dapur keluarga, acara, maupun pasokan usaha makanan di wilayah Toili dan Banggai.',
    image: brandAssets.dagingKampung,
    imageAlt: 'Daging ayam kampung segar pilihan dari AL SANDI FARM',
    imagePosition: 'object-center',
    illustrationKey: 'poultry',
  },
  {
    slug: 'pakan-ternak',
    name: 'Pakan Ternak',
    shortDescription: 'Pilihan pakan ternak bernutrisi untuk menunjang pertumbuhan unggas Anda.',
    description:
      'Menyediakan Pakan Ternak pilihan untuk mendukung pemeliharaan unggas sehari-hari. Konfirmasi jenis dan ketersediaan langsung melalui WhatsApp.',
    image: brandAssets.pakanAyam,
    imageAlt: 'Pakan ternak butiran dan jagung dalam karung goni',
    imagePosition: 'object-center',
    illustrationKey: 'feed',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((item) => item.slug === slug);
}
