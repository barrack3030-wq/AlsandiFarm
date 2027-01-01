# Instalasi dan Deployment

Kebutuhan: akun GitHub, akun Google (milik developer), Node.js di komputer developer (hanya untuk `clasp`), domain `alsandifarm.com`.

> **Baca dulu.** Ketentuan GitHub Pages membatasi pemakaian untuk bisnis online, e-commerce, atau situs yang terutama memfasilitasi transaksi komersial. Website profil dengan tombol WhatsApp berada di area abu-abu. Putuskan hal ini sebelum produksi: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
>
> Jika `alsandifarm.com` sudah punya website, simpan salinannya dan catat URL lamanya. Redirect otomatis hanya berlaku untuk halaman yang dibuat CMS ini.

## 1. Repository GitHub
1. Repo **publik** `alsandi-farm`: unggah seluruh isi folder `AL-SANDI-FARM` ke branch `main` (termasuk `.github/` dan `.nojekyll`).
2. Repo **privat** `alsandi-farm-data`: centang "Add a README". Di sini draf dan backup disimpan.
3. Repo **privat** `alsandi-farm-backend`: isi folder `backend`.
4. Simpan logo resmi sebagai `assets/logo/logo.png` di repo publik. Jangan diedit.

## 2. Token GitHub
Settings → Developer settings → Fine-grained personal access tokens:
- Repository access: **hanya** `alsandi-farm` dan `alsandi-farm-data`.
- Permissions: **Contents: Read and write**. Tidak perlu izin lain.
- Catat tanggal kedaluwarsa dan pasang pengingat untuk memperbaruinya.

## 3–5. Google Apps Script dengan clasp
```bash
npm install -g @google/clasp
# aktifkan "Google Apps Script API" di https://script.google.com/home/usersettings
clasp login
cd backend
clasp create --type standalone --title "AL SANDI FARM CMS"
git checkout appsscript.json 2>/dev/null   # pastikan manifest dari proyek ini yang dipakai
clasp push -f
```
Di editor (`clasp open`) → **Project Settings → Script Properties**, tambahkan:

| Properti | Nilai |
|---|---|
| GITHUB_TOKEN | token langkah 2 |
| GITHUB_OWNER | username/organisasi GitHub |
| GITHUB_PUBLIC_REPO | alsandi-farm |
| GITHUB_PRIVATE_REPO | alsandi-farm-data |
| GITHUB_BRANCH | main |
| SITE_URL | https://alsandifarm.com |
| SETUP_DEV_USER / SETUP_DEV_PASSWORD | akun developer |
| SETUP_CLIENT_USER / SETUP_CLIENT_PASSWORD | akun klien (sandi awal) |

Sandi: minimal 10 karakter, huruf dan angka, gunakan yang acak.

Lalu di editor jalankan berurutan:
1. `setup` — membuat akun; properti `SETUP_*` otomatis terhapus.
2. `initialPublish` — membuat file data awal.
3. (Disarankan) Triggers → tambah pemicu harian untuk `dailyBackup`.

Deploy: **Deploy → New deployment → Web app**, *Execute as: Me*, *Who has access: Anyone*. Salin URL `/exec`.
Akses "Anyone" diperlukan agar browser bisa memanggil API; keamanan dijaga oleh login dan pemeriksaan sesi di server.

Pembaruan berikutnya (URL tetap): `clasp push && clasp deploy -i <deploymentId>`.

## 6. GitHub Pages
Repo publik → Settings → Pages → Source: **GitHub Actions**.

## 7. Custom domain
Di Settings → Pages isi `alsandifarm.com`. Di DNS:
- `A` untuk `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `CNAME` untuk `www`: `<owner>.github.io`

Setelah sertifikat terbit, aktifkan **Enforce HTTPS**. CMS tersedia di `https://alsandifarm.com/admin/` (tidak perlu subdomain).

## 8. Integrasi API
Ubah `assets/js/config.js`: isi `API_URL` dengan URL `/exec`, lalu commit. URL ini bukan rahasia.

## 9. Akun klien
Dibuat oleh `setup` (langkah 3–5). Klien wajib mengganti sandi saat pertama masuk.

## 10. Pengujian setelah deploy (wajib, di sistem asli)
- [ ] Login salah ditolak; login benar berhasil; waktu login masih wajar
- [ ] Ganti sandi awal; logout
- [ ] Tambah produk dengan foto dari HP Android dan iPhone; publish
- [ ] Produk muncul di website setelah deploy Pages selesai; draft tidak muncul
- [ ] Tambah, urutkan, hapus foto galeri
- [ ] Artikel: draft, publish, edit, hapus
- [ ] Isi nomor WhatsApp, coba tombol Pesan
- [ ] Panel developer: kedua repo terhubung, repo data berstatus privat
- [ ] Backup lalu restore
- [ ] Daftarkan `sitemap.xml` di Google Search Console

## 11. Backup dan recovery
- Setiap perubahan adalah commit GitHub. Backup lengkap (konten + daftar gambar + konfigurasi nonrahasia) ada di `backups/` pada repo data.
- **Restore:** Developer → Backup & restore → Restore. Keadaan sekarang dibackup dulu, semua file divalidasi sebelum ditulis, lalu website dipublikasikan ulang.
- **Gambar terhapus:** pulihkan dari riwayat commit repo publik (`git revert`), lalu tekan Sinkronkan.
- **Restore gagal / file rusak:** buka riwayat file di GitHub, ambil versi sebelumnya, commit.
- **Source code:** beri tag Git setiap rilis. Versi CMS ada di `Config.gs`.
