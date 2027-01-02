export interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

/** Hanya isi dengan ucapan asli pelanggan yang sudah mengizinkan namanya ditampilkan. */
export const testimonials: Testimonial[] = [
  {
    name: 'Muhammad Irfan',
    location: 'Toili',
    quote:
      'Sudah beberapa kali belanja di AL SANDI FARM. Ayam dan telurnya sesuai kebutuhan, pelayanannya juga ramah. Jadi kalau butuh stok untuk di rumah, sudah tahu harus ke mana.',
  },
  {
    name: 'Nur Aisyah',
    location: 'Toili Barat',
    quote:
      'Saya mencari bibit ayam untuk dikembangkan sendiri. AL SANDI FARM membantu menyediakan kebutuhan peternakan yang saya cari. Cukup memudahkan karena tidak perlu mencari ke banyak tempat.',
  },
  {
    name: 'Andi Saputra',
    location: 'Bunta',
    quote:
      'Untuk kebutuhan ternak, sekarang lebih mudah karena ada tempat yang bisa dituju untuk mencari berbagai perlengkapan dan kebutuhan peternakan. Pelayanannya juga enak diajak komunikasi.',
  },
  {
    name: 'Siti Rahmawati',
    location: 'Luwuk',
    quote:
      'Yang saya suka, bisa bertanya dulu sebelum membeli. Jadi lebih paham produk apa yang cocok dengan kebutuhan. Pelayanannya bersahabat dan informasinya cukup jelas.',
  },
  {
    name: 'Hendra Gunawan',
    location: 'Toili',
    quote:
      'Awalnya hanya ingin mencari kebutuhan ayam, ternyata pilihan produknya cukup beragam. Tempatnya mudah dicari dan pelayanannya membantu. Semoga ke depannya semakin lengkap.',
  },
];
