import { brandAssets } from '../config/site';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  sections: ArticleSection[];
}

/**
 * DATA ARTIKEL EDUKASI PETERNAKAN
 * Konten berikut bersifat informatif umum untuk pembaca dan peternak.
 */
export const articles: Article[] = [
  {
    slug: 'tips-memilih-bibit-ayam-berkualitas',
    title: 'Tips Memilih Bibit Ayam yang Berkualitas',
    category: 'Pembibitan',
    publishedAt: '2026-03-12',
    readingTime: '4 menit baca',
    excerpt:
      'Langkah-langkah umum dalam mengamati ciri fisik dan kesiapan kandang sebelum memilih bibit ayam (DOC) untuk budidaya.',
    image: brandAssets.heroFarm,
    imageAlt: 'Kandang ayam yang bersih dan terang untuk pemeliharaan bibit',
    imagePosition: 'object-left',
    sections: [
      {
        heading: 'Mengapa pemilihan awal menentukan keberhasilan',
        paragraphs: [
          'Tahap awal pemeliharaan memegang peran penting dalam menentukan kelancaran siklus ternak. Bibit ayam yang sehat cenderung lebih cepat beradaptasi dengan lingkungan baru, memiliki nafsu makan yang baik, dan mendukung pengelolaan kandang yang lebih efisien.',
          'Artikel ini menyajikan panduan umum yang dapat dijadikan referensi awal sebelum memulai pembelian bibit.',
        ],
      },
      {
        heading: 'Ciri fisik umum bibit ayam yang sehat',
        paragraphs: [
          'Saat menerima bibit ayam, Anda dapat melakukan pengamatan visual sederhana pada kondisi tubuh dan keaktifannya:',
        ],
        bullets: [
          'Gerak aktif, lincah, dan responsif terhadap suara atau gerakan di sekitarnya.',
          'Bulu terlihat bersih, kering, dan mengembang merata di seluruh tubuh.',
          'Mata tampak jernih dan terbuka penuh, tidak sayu atau berair.',
          'Paruh, kaki, dan jari terlihat normal tanpa tanda kelainan bentuk.',
          'Area pusar telah kering dan menutup dengan baik.',
        ],
      },
      {
        heading: 'Menyiapkan kandang sebelum bibit tiba',
        paragraphs: [
          'Pastikan area brooder atau kandang awal sudah dibersihkan, kering, dan dilengkapi alas yang layak. Sumber air minum bersih serta tempat pakan yang mudah dijangkau anak ayam perlu ditata sebelum bibit dimasukkan.',
          'Pengaturan suhu ruangan dan sirkulasi udara yang seimbang membantu mengurangi stres perjalanan pada hari-hari pertama.',
        ],
      },
    ],
  },
  {
    slug: 'panduan-dasar-memelihara-ayam-kampung',
    title: 'Panduan Dasar Memelihara Ayam Kampung',
    category: 'Budidaya',
    publishedAt: '2026-02-24',
    readingTime: '5 menit baca',
    excerpt:
      'Gambaran umum mengenai kandang, kebersihan, dan pola perawatan rutin bagi peternak yang ingin memelihara ayam kampung.',
    image: brandAssets.ayamKampung,
    imageAlt: 'Sekelompok ayam kampung berjalan di pekarangan kandang kayu',
    imagePosition: 'object-center',
    sections: [
      {
        heading: 'Mengenal karakter pemeliharaan ayam kampung',
        paragraphs: [
          'Ayam kampung dikenal memiliki daya adaptasi yang baik terhadap iklim tropis. Meskipun demikian, hasil pemeliharaan tetap bergantung pada konsistensi tata kelola kandang, kebersihan, dan kecukupan nutrisi harian.',
          'Panduan ini merupakan informasi edukatif umum untuk membantu peternak memahami dasar-dasar perawatan.',
        ],
      },
      {
        heading: 'Penataan kandang yang sehat dan nyaman',
        paragraphs: [
          'Kandang yang baik tidak selalu harus mewah, namun wajib memenuhi kebutuhan dasar kenyamanan unggas:',
        ],
        bullets: [
          'Memiliki ventilasi yang cukup agar udara tetap segar dan kelembapan terkendali.',
          'Mendapatkan sinar matahari pagi secara wajar untuk membantu menjaga kondisi kering.',
          'Dilengkapi tempat bertengger, tempat makan, dan tempat minum yang mudah dibersihkan.',
          'Memiliki kepadatan yang proporsional agar ayam tidak mudah stres.',
        ],
      },
      {
        heading: 'Kebersihan dan pengamatan rutin',
        paragraphs: [
          'Pemantauan harian sangat membantu mendeteksi perubahan perilaku sejak dini. Membersihkan sisa pakan basah, mengganti air minum secara rutin, serta menjaga alas kandang tetap kering adalah kebiasaan sederhana yang sangat bermanfaat bagi kesehatan ayam.',
        ],
      },
    ],
  },
  {
    slug: 'pentingnya-pakan-berkualitas-dalam-peternakan',
    title: 'Pentingnya Pakan Berkualitas dalam Peternakan',
    category: 'Pakan & Nutrisi',
    publishedAt: '2026-01-30',
    readingTime: '4 menit baca',
    excerpt:
      'Memahami peran pakan sesuai tahap umur serta cara penyimpanan yang tepat agar nutrisi unggas tetap terjaga.',
    image: brandAssets.pakanAyam,
    imageAlt: 'Butiran pakan ayam dan jagung giling di dalam karung goni',
    imagePosition: 'object-center',
    sections: [
      {
        heading: 'Pakan sebagai penopang utama pertumbuhan',
        paragraphs: [
          'Dalam usaha peternakan unggas, pakan merupakan salah satu komponen terbesar sekaligus penentu utama perkembangan ternak. Pakan yang seimbang membantu mendukung pertumbuhan tubuh, energi harian, dan ketahanan unggas.',
          'Penjelasan berikut disampaikan sebagai pengetahuan umum seputar manajemen pakan ternak.',
        ],
      },
      {
        heading: 'Menyesuaikan jenis pakan dengan fase pemeliharaan',
        paragraphs: [
          'Kebutuhan nutrisi unggas berubah seiring bertambahnya usia. Secara umum, fase awal membutuhkan pakan dengan ukuran butiran halus dan komposisi pertumbuhan awal seperti seri starter, sedangkan fase lanjutan beralih ke pakan finisher atau pakan penunjang sesuai tujuan pemeliharaan.',
        ],
      },
      {
        heading: 'Tips menjaga kualitas pakan selama penyimpanan',
        paragraphs: [
          'Pakan yang baik dapat menurun mutunya apabila tidak disimpan dengan benar. Beberapa langkah sederhana yang dapat diterapkan:',
        ],
        bullets: [
          'Simpan karung pakan di ruang kering, teduh, dan berventilasi baik.',
          'Gunakan alas kayu atau palet agar karung tidak bersentuhan langsung dengan lantai.',
          'Tutup kembali karung dengan rapat setelah digunakan untuk menghindari kelembapan.',
          'Terapkan prinsip gunakan pakan yang lebih lama terlebih dahulu.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((item) => item.slug === slug);
}

export function getArticleCategories(): string[] {
  return Array.from(new Set(articles.map((item) => item.category)));
}

export function getRelatedArticles(article: Article, limit = 2): Article[] {
  return articles.filter((item) => item.slug !== article.slug).slice(0, limit);
}
