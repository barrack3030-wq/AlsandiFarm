import { brandAssets } from '../config/site';

export type GalleryCategory =
  | 'Semua'
  | 'Kandang & Aktivitas'
  | 'Ayam & Bibit KUB'
  | 'Telur Segar'
  | 'Pakan Ternak';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const galleryCategories: GalleryCategory[] = [
  'Semua',
  'Kandang & Aktivitas',
  'Ayam & Bibit KUB',
  'Telur Segar',
  'Pakan Ternak',
];

/**
 * DATA GALERI FOTO AL SANDI FARM
 * Fokus pada aktivitas kandang, ayam kampung & KUB, telur segar, serta pakan ternak.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'kandang-utama',
    title: 'Suasana Kandang Pagi Hari',
    category: 'Kandang & Aktivitas',
    caption: 'Sirkulasi udara terbuka dan pencahayaan alami di area pemeliharaan unggas.',
    image: brandAssets.heroFarm,
    imageAlt: 'Kandang kayu terbuka dengan ayam putih dan coklat di pagi hari',
    imagePosition: 'object-center',
  },
  {
    id: 'ayam-kampung-kub',
    title: 'Ayam Kampung & Bibit KUB',
    category: 'Ayam & Bibit KUB',
    caption: 'Ayam kampung dengan bulu sehat beraktivitas di area peternakan.',
    image: brandAssets.ayamKampung,
    imageAlt: 'Ayam kampung coklat dan tembaga di halaman kandang',
    imagePosition: 'object-center',
  },
  {
    id: 'telur-segar-keranjang',
    title: 'Telur Ayam Kampung & Horn',
    category: 'Telur Segar',
    caption: 'Telur ayam kampung dan telur ayam horn segar ditata rapi di keranjang bambu.',
    image: brandAssets.telurSegar,
    imageAlt: 'Telur ayam segar dalam keranjang anyaman bambu di meja kayu',
    imagePosition: 'object-center',
  },
  {
    id: 'pakan-ternak-karung',
    title: 'Persediaan Pakan Ternak',
    category: 'Pakan Ternak',
    caption: 'Pilihan pakan ternak bernutrisi untuk menunjang kebutuhan harian unggas.',
    image: brandAssets.pakanAyam,
    imageAlt: 'Pakan ternak butiran dan jagung dalam karung goni',
    imagePosition: 'object-center',
  },
  {
    id: 'doc-ayam-kub',
    title: 'Pemeliharaan DOC Ayam KUB',
    category: 'Ayam & Bibit KUB',
    caption: 'Area pemeliharaan DOC yang bersih, hangat, dan kering pada masa awal pertumbuhan.',
    image: brandAssets.docKub,
    imageAlt: 'DOC Ayam KUB sehat dalam kotak kayu dengan alas serutan kering',
    imagePosition: 'object-center',
  },
  {
    id: 'telur-horn-pilihan',
    title: 'Telur Ayam Horn',
    category: 'Telur Segar',
    caption: 'Penataan telur ayam horn segar bercangkang halus sebelum dikirim ke pelanggan.',
    image: brandAssets.telurHorn,
    imageAlt: 'Telur ayam horn segar pada wadah keramik putih bersih',
    imagePosition: 'object-center',
  },
  {
    id: 'daging-ayam-kampung',
    title: 'Daging Ayam Kampung Segar',
    category: 'Ayam & Bibit KUB',
    caption: 'Penyajian higienis daging ayam kampung segar untuk kebutuhan dapur maupun kuliner.',
    image: brandAssets.dagingKampung,
    imageAlt: 'Daging ayam kampung segar bersih di atas kertas cokelat alami dan papan kayu',
    imagePosition: 'object-center',
  },
];
