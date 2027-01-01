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

const fromCms: GalleryItem[] = cmsPhotos.map((g) => ({
  id: g.id,
  title: g.title || g.category,
  category: g.category,
  caption: g.description,
  image: cmsImage(g.image),
  imageAlt: g.altText || g.title || 'AL SANDI FARM',
  imagePosition: g.imagePosition ?? undefined,
}));

export const galleryItems: GalleryItem[] = fromCms;
export const galleryCategories: GalleryCategory[] = Array.from(
  new Set([...builtInCategories, ...fromCms.map((g) => g.category)])
);
