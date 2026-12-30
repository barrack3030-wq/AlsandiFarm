/**
 * KONFIGURASI UTAMA AL SANDI FARM
 * ------------------------------------------------------------------
 * Pemilik website dapat memperbarui logo, nomor WhatsApp, telepon,
 * email, jam operasional, dan tautan media sosial cukup dari file ini.
 */

export const siteConfig = {
  brandName: 'AL SANDI FARM',
  tagline: 'ONLY THE BEST FOR YOUR FARM.',
  logoCaption: 'FRESH POULTRY MEAT & EGG',
  description:
    'AL SANDI FARM menyediakan Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC Ayam KUB, Bibit Ayam KUB, dan Pakan Ternak di Toili, Kabupaten Banggai, Sulawesi Tengah.',

  /**
   * LOGO RESMI
   * Saat ini menggunakan aset placeholder yang disesuaikan dengan identitas merek.
   * Untuk mengganti dengan file logo asli Anda:
   * 1. Letakkan file asli di: public/images/logo/al-sandi-farm-logo.png
   * 2. Ubah nilai logoUrl di bawah menjadi: '/images/logo/al-sandi-farm-logo.png'
   */
  logoUrl: '/src/assets/images/al_sandi_farm_logo_1798597247160.jpg',
  logoAlt: 'Logo resmi AL SANDI FARM — Fresh Poultry Meat & Egg',

  /**
   * LOKASI USAHA
   */
  location: {
    short: 'Toili — Banggai, Indonesia',
    district: 'Toili',
    regency: 'Kabupaten Banggai',
    province: 'Sulawesi Tengah',
    country: 'Indonesia',
    full: 'Toili, Kabupaten Banggai, Sulawesi Tengah, Indonesia',
    note: 'Silakan hubungi kami terlebih dahulu untuk panduan rute lokasi usaha di wilayah Toili.',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=122.1800%2C-1.4800%2C122.4600%2C-1.2600&layer=mapnik',
    mapExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Toili,+Kabupaten+Banggai,+Sulawesi+Tengah,+Indonesia',
  },

  /**
   * KONTAK & WHATSAPP
   * Ganti nilai whatsappNumber dengan nomor resmi dalam format internasional
   * tanpa tanda "+" maupun spasi. Contoh: "6281234567890"
   */
  contact: {
    whatsappNumber: 'REPLACE_WITH_OFFICIAL_NUMBER',
    phoneDisplay: 'Belum dikonfigurasi (isi di src/config/site.ts)',
    whatsappDisplay: 'Belum dikonfigurasi (isi di src/config/site.ts)',
    email: 'REPLACE_WITH_OFFICIAL_EMAIL',
    emailDisplay: 'Belum dikonfigurasi (isi di src/config/site.ts)',
    operatingHours: 'Dapat disesuaikan di src/config/site.ts',
  },

  /**
   * MEDIA SOSIAL
   */
  social: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },

  copyrightYear: 2026,
};

/**
 * Aset visual terpusat agar pemilik mudah mengganti foto tanpa mengedit komponen.
 */
export const brandAssets = {
  heroFarm: '/src/assets/images/hero_poultry_farm_1798597245543.jpg',
  ayamKampung: '/src/assets/images/ayam_kampung_farm_1798597246195.jpg',
  telurSegar: '/src/assets/images/telur_segar_basket_1798597246181.jpg',
  telurHorn: '/src/assets/images/telur_horn_clean_1798615021401.jpg',
  docKub: '/src/assets/images/doc_ayam_kub_editorial_1798614997694.jpg',
  dagingKampung: '/src/assets/images/daging_ayam_kampung_editorial_1798614998164.jpg',
  pakanAyam: '/src/assets/images/pakan_ayam_grain_1798597247578.jpg',
} as const;

export const isWhatsAppConfigured = (): boolean => {
  const cleaned = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return cleaned.length >= 10 && !siteConfig.contact.whatsappNumber.includes('REPLACE');
};

export const buildWhatsAppUrl = (message: string): string => {
  const cleaned = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
};

export const buildProductInquiryMessage = (productName: string): string => {
  return `Halo AL SANDI FARM, saya ingin bertanya mengenai produk ${productName}. Mohon informasi lebih lanjut.`;
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Halo AL SANDI FARM, saya ingin mendapatkan informasi mengenai Telur Ayam Kampung, Telur Ayam Horn, Daging Ayam Kampung, DOC/Bibit Ayam KUB, atau Pakan Ternak.';
