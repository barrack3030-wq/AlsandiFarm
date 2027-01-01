# Status CMS

- Panel admin di `/admin/`; backend Apps Script mode satu repo (`cms-data/`, `public/data/`, `public/images/`).
- **Tersambung saat build** (`src/data/cms.ts`): artikel, produk, dan galeri dari CMS. Data bawaan di `src/data/*.ts` tetap tampil.
- **Belum tersambung:** Konten Website (beranda, tentang, kontak, footer), SEO beranda, tombol pesan/format WhatsApp, pratinjau konten.
- Data bawaan belum dipindahkan ke CMS, jadi hanya bisa diubah lewat kode.
