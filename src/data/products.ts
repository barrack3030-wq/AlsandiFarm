import { cmsImage, cmsProducts } from './cms';
import { cmsCategorySlug } from './categories';
import type { IllustrationKey } from './categories';

export interface ProductSpecification {
  label: string;
  value: string;
}

export type StockStatus = 'available' | 'confirm' | 'out_of_stock';
export type PurchaseMode = 'direct_cart' | 'inquiry_only';

export interface Product {
  slug: string;
  name: string;
  categorySlug: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  /** Label satuan pesanan (contoh: 'rak', 'boks', 'ekor', 'kg', 'karung'). */
  unitLabel: string;
  /** Status ketersediaan yang tampil pada katalog dan halaman detail produk. */
  stockStatus: StockStatus;
  /**
   * 'direct_cart': dapat langsung ditambahkan ke keranjang .
   * 'inquiry_only': tetap bisa dimasukkan ke daftar pesanan atau ditanyakan via WhatsApp.
   */
  purchaseMode: PurchaseMode;
  /**
   * Tandai apakah item ini adalah data contoh katalog untuk demonstrasi.
   */
  isSampleInventory: boolean;
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  illustrationKey: IllustrationKey;
  specifications?: ProductSpecification[];
  /** Harga dari CMS, contoh: "Rp 45.000 / ekor". */
  priceLabel?: string;
}

export const stockStatusLabels: Record<StockStatus, string> = {
  available: 'Konfirmasi Ketersediaan',
  confirm: 'Konfirmasi Ketersediaan',
  out_of_stock: 'Stok Kosong',
};

const fromCms: Product[] = cmsProducts.map((p) => {
  const ready = p.status === 'published' && p.stock > 0;
  const priceLabel = p.price > 0 ? `Rp ${String(p.price).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} / ${p.unit}` : undefined;
  return {
    slug: p.slug,
    name: p.name,
    categorySlug: cmsCategorySlug(p.category),
    shortDescription: p.shortDescription || p.name,
    description: p.description || p.shortDescription || p.name,
    featured: p.featured,
    unitLabel: p.unit,
    stockStatus: p.status === 'out_of_stock' ? 'out_of_stock' : ready ? 'available' : ((p.stockStatus as StockStatus) || 'confirm'),
    purchaseMode: ready ? 'direct_cart' : ((p.purchaseMode as PurchaseMode) || 'inquiry_only'),
    isSampleInventory: false,
    image: cmsImage(p.image) || undefined,
    imageAlt: p.altText || p.name,
    illustrationKey: (p.illustrationKey as IllustrationKey) || 'poultry',
    imagePosition: p.imagePosition ?? undefined,
    priceLabel,
    specifications: p.specifications ?? [
      { label: 'Kategori', value: p.category },
      ...(priceLabel ? [{ label: 'Harga', value: priceLabel }] : []),
    ],
  };
});

export const products: Product[] = fromCms;

export function getFeaturedProducts(): Product[] {
  return products.filter((item) => item.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((item) => item.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((item) => item.categorySlug === categorySlug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (item) => item.slug !== product.slug && item.categorySlug === product.categorySlug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = products.filter(
    (item) => item.slug !== product.slug && item.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}
