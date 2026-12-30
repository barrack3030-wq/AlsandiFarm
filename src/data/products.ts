import { brandAssets } from '../config/site';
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
  /**
   * Harga satuan dalam Rupiah. Gunakan null apabila harga memerlukan
   * konfirmasi langsung melalui WhatsApp.
   */
  price: number | null;
  /**
   * True bila harga yang tercantum masih berupa data demonstrasi sementara.
   * Ubah menjadi false setelah pemilik mengisi harga resmi usaha.
   */
  isDemoPrice: boolean;
  /** Label satuan harga (contoh: 'rak', 'boks', 'ekor', 'kg', 'karung'). */
  unitLabel: string;
  /** Status ketersediaan yang tampil pada katalog dan halaman detail produk. */
  stockStatus: StockStatus;
  /**
   * 'direct_cart': dapat langsung ditambahkan ke keranjang dengan estimasi subtotal.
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
}

export const stockStatusLabels: Record<StockStatus, string> = {
  available: 'Tersedia (Contoh)',
  confirm: 'Konfirmasi Ketersediaan',
  out_of_stock: 'Stok Kosong',
};

/**
 * DATA PRODUK RESMI AL SANDI FARM (HANYA 6 PRODUK)
 * ------------------------------------------------------------------
 * 1. Telur Ayam Kampung
 * 2. DOC Ayam KUB
 * 3. Bibit Ayam KUB
 * 4. Telur Ayam Horn
 * 5. Daging Ayam Kampung
 * 6. Pakan Ternak
 *
 * Catatan: Harga bertanda `isDemoPrice: true` masih berupa contoh sementara
 * agar perhitungan keranjang dan kuantitas dapat diuji. Ganti dengan harga
 * resmi usaha Anda atau ubah menjadi `null` untuk konfirmasi harga via WhatsApp.
 */
export const products: Product[] = [
  {
    slug: 'telur-ayam-kampung',
    name: 'Telur Ayam Kampung',
    categorySlug: 'telur-segar',
    shortDescription:
      'Telur ayam kampung segar pilihan untuk kebutuhan rumah tangga maupun usaha kuliner.',
    description:
      'Telur Ayam Kampung segar dari lingkungan peternakan yang terjaga. Silakan pilih jumlah pesanan Anda atau hubungi AL SANDI FARM via WhatsApp untuk konfirmasi stok dan harga resmi terbaru.',
    featured: true,
    price: 72000,
    isDemoPrice: true,
    unitLabel: 'rak',
    stockStatus: 'available',
    purchaseMode: 'direct_cart',
    isSampleInventory: true,
    image: brandAssets.telurSegar,
    imageAlt: 'Telur ayam kampung segar dalam keranjang bambu',
    imagePosition: 'object-center',
    illustrationKey: 'eggs',
    specifications: [
      { label: 'Kategori', value: 'Telur Segar' },
      { label: 'Satuan Penjualan', value: 'Per rak (dapat disesuaikan)' },
      { label: 'Area Layanan', value: 'Toili, Kabupaten Banggai' },
    ],
  },
  {
    slug: 'doc-ayam-kub',
    name: 'DOC Ayam KUB',
    categorySlug: 'doc-dan-bibit-kub',
    shortDescription:
      'DOC Ayam KUB (Day Old Chick) sehat sebagai langkah awal budidaya ayam kampung unggul.',
    description:
      'DOC Ayam KUB diperuntukkan bagi peternak yang ingin memulai atau menambah populasi kandang ayam kampung unggul. Silakan tentukan kuantitas pesanan atau konfirmasi jadwal ketersediaan melalui WhatsApp.',
    featured: true,
    price: null,
    isDemoPrice: false,
    unitLabel: 'boks',
    stockStatus: 'confirm',
    purchaseMode: 'inquiry_only',
    isSampleInventory: true,
    image: brandAssets.docKub,
    imageAlt: 'DOC Ayam KUB sehat dalam kotak pemeliharaan kayu yang bersih',
    imagePosition: 'object-center',
    illustrationKey: 'chick',
    specifications: [
      { label: 'Kategori', value: 'DOC & Bibit Ayam KUB' },
      { label: 'Satuan Pemesanan', value: 'Per boks / ekor (konfirmasi via WhatsApp)' },
      { label: 'Harga & Jadwal', value: 'Konfirmasi melalui WhatsApp' },
    ],
  },
  {
    slug: 'bibit-ayam-kub',
    name: 'Bibit Ayam KUB',
    categorySlug: 'doc-dan-bibit-kub',
    shortDescription:
      'Bibit Ayam KUB pilihan untuk mendukung usaha peternakan ayam kampung skala rumah tangga maupun usaha.',
    description:
      'Bibit Ayam KUB disiapkan untuk membantu peternak mendapatkan awal pemeliharaan yang baik. Hubungi AL SANDI FARM untuk menanyakan usia bibit, harga resmi, dan jadwal ketersediaan terkini.',
    featured: true,
    price: null,
    isDemoPrice: false,
    unitLabel: 'ekor',
    stockStatus: 'confirm',
    purchaseMode: 'inquiry_only',
    isSampleInventory: true,
    image: brandAssets.ayamKampung,
    imageAlt: 'Bibit Ayam KUB di area peternakan terbuka',
    imagePosition: 'object-right',
    illustrationKey: 'chick',
    specifications: [
      { label: 'Kategori', value: 'DOC & Bibit Ayam KUB' },
      { label: 'Satuan Pemesanan', value: 'Per ekor (konfirmasi via WhatsApp)' },
      { label: 'Harga & Ketersediaan', value: 'Konfirmasi melalui WhatsApp' },
    ],
  },
  {
    slug: 'telur-ayam-horn',
    name: 'Telur Ayam Horn',
    categorySlug: 'telur-segar',
    shortDescription:
      'Telur Ayam Horn segar bercangkang kuat untuk kebutuhan dapur harian dan usaha makanan.',
    description:
      'Telur Ayam Horn segar untuk kebutuhan konsumsi sehari-hari, warung, maupun usaha kuliner. Pilih jumlah rak yang diinginkan untuk langsung dihitung estimasinya di keranjang atau konfirmasi via WhatsApp.',
    featured: true,
    price: 58000,
    isDemoPrice: true,
    unitLabel: 'rak',
    stockStatus: 'available',
    purchaseMode: 'direct_cart',
    isSampleInventory: true,
    image: brandAssets.telurHorn,
    imageAlt: 'Telur ayam horn segar tersusun rapi pada wadah keramik',
    imagePosition: 'object-center',
    illustrationKey: 'eggs',
    specifications: [
      { label: 'Kategori', value: 'Telur Segar' },
      { label: 'Satuan Penjualan', value: 'Per rak (dapat disesuaikan)' },
      { label: 'Ketersediaan Aktual', value: 'Konfirmasi melalui WhatsApp' },
    ],
  },
  {
    slug: 'daging-ayam-kampung',
    name: 'Daging Ayam Kampung',
    categorySlug: 'daging-ayam-kampung',
    shortDescription:
      'Daging Ayam Kampung segar pilihan untuk kebutuhan konsumsi keluarga, acara, maupun kuliner.',
    description:
      'Daging Ayam Kampung segar yang terjaga kualitasnya. Tentukan jumlah pesanan Anda pada fitur kuantitas atau hubungi tim AL SANDI FARM untuk menanyakan ukuran dan ketersediaan hari ini.',
    featured: true,
    price: 75000,
    isDemoPrice: true,
    unitLabel: 'ekor',
    stockStatus: 'available',
    purchaseMode: 'direct_cart',
    isSampleInventory: true,
    image: brandAssets.dagingKampung,
    imageAlt: 'Daging ayam kampung segar di atas kertas alami dan talenan kayu',
    imagePosition: 'object-center',
    illustrationKey: 'poultry',
    specifications: [
      { label: 'Kategori', value: 'Daging Ayam Kampung' },
      { label: 'Satuan Penjualan', value: 'Per ekor (data contoh)' },
      { label: 'Area Layanan', value: 'Toili, Kabupaten Banggai' },
    ],
  },
  {
    slug: 'pakan-ternak',
    name: 'Pakan Ternak',
    categorySlug: 'pakan-ternak',
    shortDescription:
      'Pakan ternak bernutrisi untuk mendukung pertumbuhan dan pemeliharaan unggas harian.',
    description:
      'Pakan Ternak pilihan untuk menunjang kebutuhan nutrisi unggas di berbagai tahap pemeliharaan. Pilih kuantitas karung yang diinginkan atau tanyakan jenis dan ketersediaan merek terbaru melalui WhatsApp.',
    featured: true,
    price: 415000,
    isDemoPrice: true,
    unitLabel: 'karung',
    stockStatus: 'available',
    purchaseMode: 'direct_cart',
    isSampleInventory: true,
    image: brandAssets.pakanAyam,
    imageAlt: 'Pakan ternak butiran dan jagung dalam karung goni',
    imagePosition: 'object-center',
    illustrationKey: 'feed',
    specifications: [
      { label: 'Kategori', value: 'Pakan Ternak' },
      { label: 'Satuan Penjualan', value: 'Per karung (data contoh)' },
      { label: 'Jenis & Merek', value: 'Konfirmasi melalui WhatsApp' },
    ],
  },
];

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
