import { brandAssets } from '../config/site';
import { cmsImage, cmsPhotos } from './cms';

export type GalleryCategory = string;

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

const builtInCategories: GalleryCategory[] = [
  'Semua',
  'Kandang & Aktivitas',
  'Ayam & Bibit KUB',
  'Telur Segar',
];

/**
 * DATA GALERI FOTO AL SANDI FARM
 * Fokus pada aktivitas kandang, ayam kampung & KUB, serta telur segar.
 */
const builtInItems: GalleryItem[] = [
  {
    id: 'kandang-pembesaran',
    title: 'Kandang Pembesaran',
    category: 'Kandang & Aktivitas',
    caption: 'Petak-petak kandang pembesaran dengan tempat pakan dan minum.',
    image: brandAssets.kandangPembesaran,
    imageAlt: 'Puluhan ayam muda di kandang berjaring',
    imagePosition: 'object-[center_75%]',
  },
  {
    id: 'doc-ayam-kub',
    title: 'DOC Ayam KUB',
    category: 'Ayam & Bibit KUB',
    caption: 'Anak ayam umur dini di kotak pemeliharaan yang dihangatkan.',
    image: brandAssets.docKubPenuh,
    imageAlt: 'Anak ayam berkumpul di sekitar tempat minum',
    imagePosition: 'object-center',
  },
  {
    id: 'mesin-tetas',
    title: 'Mesin Tetas Telur',
    category: 'Kandang & Aktivitas',
    caption: 'Mesin tetas dengan pengatur suhu untuk menetaskan telur.',
    image: brandAssets.mesinTetas,
    imageAlt: 'Mesin tetas berisi rak telur',
    imagePosition: 'object-center',
  },
  {
    id: 'kegiatan-bimtek',
    title: 'Bimbingan Teknis Ayam KUB',
    category: 'Kandang & Aktivitas',
    caption: 'Pemilik AL SANDI FARM mengikuti sosialisasi dan bimbingan teknis budidaya ternak ayam KUB.',
    image: brandAssets.kegiatan,
    imageAlt: 'Peserta sosialisasi budidaya ayam KUB duduk di meja pertemuan',
    imagePosition: 'object-center',
  },
  {
    id: 'bibit-kub',
    title: 'Bibit Ayam KUB',
    category: 'Ayam & Bibit KUB',
    caption: 'Ayam muda di kandang beralas sekam.',
    image: brandAssets.bibitKub,
    imageAlt: 'Ayam muda hitam dan putih di kandang beralas sekam',
    imagePosition: 'object-center',
  },
  {
    id: 'box-brooder',
    title: 'Kotak Penghangat DOC',
    category: 'Ayam & Bibit KUB',
    caption: 'Kotak pemeliharaan DOC dengan lampu penghangat.',
    image: brandAssets.boxBrooder,
    imageAlt: 'Anak ayam di dalam kotak berpenutup kawat dengan lampu',
    imagePosition: 'object-center',
  },
  {
    id: 'telur',
    title: 'Telur dan Pemeliharaan DOC',
    category: 'Telur Segar',
    caption: 'Telur yang baru dikumpulkan di samping kotak pemeliharaan.',
    image: brandAssets.indukanTelur,
    imageAlt: 'Rak telur di samping kotak pemeliharaan anak ayam',
    imagePosition: 'object-bottom',
  },
  {
    id: 'kandang-baterai',
    title: 'Kandang Baterai',
    category: 'Kandang & Aktivitas',
    caption: 'Deretan kandang kayu dengan saluran pakan dan air.',
    image: brandAssets.kandangBaterai,
    imageAlt: 'Lorong kandang baterai dari kayu',
    imagePosition: 'object-center',
  },
  {
    id: 'kandang-berjaring',
    title: 'Kandang Berjaring',
    category: 'Kandang & Aktivitas',
    caption: 'Kandang dengan dinding jaring agar udara mengalir.',
    image: brandAssets.kandangBerjaring,
    imageAlt: 'Ayam di kandang berdinding jaring',
    imagePosition: 'object-[center_70%]',
  },
  {
    id: 'ayam-muda',
    title: 'Ayam Muda',
    category: 'Ayam & Bibit KUB',
    caption: 'Ayam muda dengan tempat pakan dan minum di kandangnya.',
    image: brandAssets.kandangAyamMuda,
    imageAlt: 'Ayam muda di kandang beralas tanah',
    imagePosition: 'object-center',
  },
];

const fromCms: GalleryItem[] = cmsPhotos.map((g) => ({
  id: g.id,
  title: g.title || g.category,
  category: g.category,
  caption: g.description,
  image: cmsImage(g.image),
  imageAlt: g.altText || g.title || 'AL SANDI FARM',
}));

export const galleryItems: GalleryItem[] = [...fromCms, ...builtInItems];
export const galleryCategories: GalleryCategory[] = Array.from(
  new Set([...builtInCategories, ...fromCms.map((g) => g.category)])
);
