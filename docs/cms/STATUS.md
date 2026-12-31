# Status CMS di repo ini — JANGAN merge ke main dulu

Branch `cms-admin` berisi panel admin dan dokumentasi. Website yang tayang tidak berubah.

## Belum bisa dipakai karena
1. Backend Apps Script belum ada di repo ini (harus disimpan di repo privat) dan belum di-deploy.
2. `public/assets/js/config.js` belum berisi URL Web App.
3. CMS dibuat untuk website statis yang membaca `data/*.json`. Website ini (React + Vite) membaca `src/data/*.ts`.

## Pekerjaan integrasi yang tersisa
- Backend menulis ke `public/data/` dan `public/images/`, bukan ke akar repo.
- Halaman React membaca JSON tersebut; data lama di `src/data/*.ts` dipindahkan ke CMS.
- Halaman produk/artikel, sitemap, dan SEO mengikuti prerender yang sudah ada (bukan halaman statis buatan CMS).
- Pratinjau konten disesuaikan dengan halaman React.

`INSTALLATION.md`, `ADMIN_GUIDE.md`, dan `DEVELOPER_GUIDE.md` masih menggambarkan versi website statis.
