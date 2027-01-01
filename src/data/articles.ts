import { brandAssets } from '../config/site';
import { cmsArticles, cmsHtml, cmsImage, plainText } from './cms';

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
  /** Isi dari CMS (sudah disanitasi). Dipakai menggantikan sections. */
  html?: string;
}

/**
 * DATA ARTIKEL EDUKASI PETERNAKAN
 * Konten berikut bersifat informatif umum untuk pembaca dan peternak.
 */
const builtInArticles: Article[] = [
  {
    slug: 'peternakan-ayam-kub-di-toili-banggai',
    title: 'Peternakan Ayam KUB di Toili, Banggai: Mengenal AL SANDI FARM',
    category: 'Profil Peternakan',
    publishedAt: '2026-12-31',
    readingTime: '3 menit baca',
    excerpt:
      'Melihat dari dekat peternakan ayam AL SANDI FARM di Mansahang, Toili, Kabupaten Banggai: dari mesin tetas, kotak DOC, sampai kandang pembesaran.',
    image: brandAssets.kandangPembesaran,
    imageAlt: 'Kandang pembesaran ayam AL SANDI FARM',
    imagePosition: 'object-[center_70%]',
    sections: [
      {
        heading: 'Peternakan ayam di Mansahang, Toili',
        paragraphs: [
          'AL SANDI FARM berada di Mansahang, Kecamatan Toili, Kabupaten Banggai, Sulawesi Tengah. Salah satu fokus kami adalah ayam KUB (Kampung Unggul Balitbangtan), ayam kampung unggul hasil seleksi lembaga penelitian Kementerian Pertanian.',
        ],
      },
      {
        heading: 'Dari telur sampai ayam muda',
        paragraphs: ['Beberapa bagian kegiatan di peternakan kami:'],
        bullets: [
          'Mesin tetas dengan pengatur suhu untuk menetaskan telur.',
          'Kotak brooder berlampu penghangat untuk anak ayam.',
          'Kandang pembesaran berdinding jaring dengan tempat pakan dan minum.',
          'Kandang baterai dari kayu.',
        ],
      },
      {
        heading: 'Terus belajar',
        paragraphs: [
          'Pemilik AL SANDI FARM mengikuti Sosialisasi dan Bimbingan Teknis Budidaya Ternak Ayam KUB, program kerja sama JOB Pertamina Medco E&P Tomori Sulawesi dengan Dinas Peternakan dan Kesehatan Hewan Kabupaten Banggai.',
        ],
      },
      {
        heading: 'Produk dan cara memesan',
        paragraphs: [
          'Kami menyediakan DOC dan bibit ayam KUB, telur ayam kampung dan horn, daging ayam kampung, serta pakan ternak. Stok berubah dari waktu ke waktu, jadi tanyakan ketersediaannya lebih dulu.',
          'Pesanan dapat datang dari Toili, Luwuk, Palu, maupun daerah lain di Sulawesi Tengah. Hubungi kami lewat WhatsApp +62 852-5629-3180 dan sebutkan produk, jumlah, serta alamat Anda.',
        ],
      },
    ],
  },
  {
    slug: 'cara-memesan-dan-merawat-doc-ayam-kub',
    title: 'Cara Memesan dan Merawat DOC Ayam KUB yang Baru Tiba',
    category: 'Pembibitan',
    publishedAt: '2026-12-31',
    readingTime: '4 menit baca',
    excerpt:
      'Panduan praktis untuk peternak di Sulawesi Tengah: apa yang disiapkan sebelum memesan DOC ayam KUB dan cara merawatnya pada hari-hari pertama.',
    image: brandAssets.docKubPenuh,
    imageAlt: 'Anak ayam KUB berkumpul di sekitar tempat minum',
    imagePosition: 'object-center',
    sections: [
      {
        heading: 'Sebelum memesan',
        paragraphs: [
          'DOC (Day Old Chick) adalah anak ayam umur sehari. KUB (Kampung Unggul Balitbangtan) adalah ayam kampung unggul hasil seleksi lembaga penelitian Kementerian Pertanian. Sebelum memesan, pastikan tempatnya sudah siap.',
          'AL SANDI FARM di Mansahang, Toili, melayani pesanan untuk wilayah Sulawesi Tengah. Saat menghubungi kami lewat WhatsApp, sampaikan:',
        ],
        bullets: [
          'Jumlah DOC yang dibutuhkan.',
          'Alamat lengkap beserta kecamatan dan kabupaten.',
          'Tanggal Anda siap menerima.',
          'Pertanyaan tentang stok, cara pengiriman, dan vaksin yang sudah diberikan.',
        ],
      },
      {
        heading: 'Siapkan kandang sebelum DOC tiba',
        paragraphs: ['Selesaikan persiapan paling lambat sehari sebelumnya:'],
        bullets: [
          'Bersihkan dan desinfeksi kotak brooder serta peralatan.',
          'Pasang alas koran, lalu ganti bila basah atau kotor.',
          'Nyalakan pemanas lebih awal agar kotak sudah hangat.',
          'Siapkan tempat minum dan tempat pakan yang mudah dijangkau.',
          'Jangan terlalu padat. Sebagai acuan, kotak 100 x 50 x 40 cm menampung sekitar 30 sampai 70 ekor.',
        ],
      },
      {
        heading: 'Hari pertama: minum dulu, lalu pakan',
        paragraphs: [
          'Setelah perjalanan, berikan air minum bersih yang dicampur sedikit gula merah, sekitar 2% (20 gram per liter air). Sesudah anak ayam minum, berikan pakan starter sedikit demi sedikit tetapi sering.',
          'Air minum harus selalu tersedia. Ganti dan cuci tempat minum secara rutin.',
        ],
      },
      {
        heading: 'Atur kehangatan dari perilaku anak ayam',
        paragraphs: [
          'DOC belum mampu mengatur suhu tubuhnya sendiri, sehingga pemanas dibutuhkan terutama pada minggu-minggu awal dan malam hari. Angka suhu anjuran berbeda antar panduan, jadi amati juga perilakunya:',
        ],
        bullets: [
          'Bergerombol di bawah lampu: kotak terlalu dingin.',
          'Menjauhi lampu dan megap-megap: terlalu panas.',
          'Menyebar merata, aktif makan dan minum: suhunya nyaman.',
        ],
      },
      {
        heading: 'Vaksinasi dan tanda bahaya',
        paragraphs: [
          'Tanyakan riwayat vaksin DOC saat memesan, lalu susun jadwal lanjutan, termasuk vaksin ND (tetelo), bersama petugas peternakan atau dokter hewan setempat.',
          'Segera hubungi petugas bila ada anak ayam yang lesu, tidak mau makan, diare, sulit bernapas, atau mati mendadak. Pisahkan ayam yang sakit dari yang sehat.',
        ],
      },
    ],
  },
  {
    slug: 'tips-memilih-bibit-ayam-berkualitas',
    title: 'Tips Memilih Bibit Ayam yang Berkualitas',
    category: 'Pembibitan',
    publishedAt: '2026-03-12',
    readingTime: '4 menit baca',
    excerpt:
      'Langkah-langkah umum dalam mengamati ciri fisik dan kesiapan kandang sebelum memilih bibit ayam (DOC) untuk budidaya.',
    image: brandAssets.boxBrooder,
    imageAlt: 'Kotak pemeliharaan anak ayam dengan lampu penghangat',
    imagePosition: 'object-center',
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
    imageAlt: 'Sekelompok ayam muda di kandang beralas sekam',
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

const fromCms: Article[] = cmsArticles.map((a) => {
  const text = plainText(a.content);
  return {
    slug: a.slug,
    title: a.title,
    category: a.category,
    publishedAt: a.publishDate,
    readingTime: `${Math.max(1, Math.round(text.split(' ').length / 200))} menit baca`,
    excerpt: a.seo?.description || (text.length > 155 ? `${text.slice(0, 152).trimEnd()}…` : text),
    image: cmsImage(a.image),
    imageAlt: a.altText || a.title,
    sections: [],
    html: cmsHtml(a.content),
  };
});

export const articles: Article[] = [
  ...fromCms,
  ...builtInArticles.filter((item) => !fromCms.some((c) => c.slug === item.slug)),
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((item) => item.slug === slug);
}

export function getArticleCategories(): string[] {
  return Array.from(new Set(articles.map((item) => item.category)));
}

export function getRelatedArticles(article: Article, limit = 2): Article[] {
  return articles.filter((item) => item.slug !== article.slug).slice(0, limit);
}
