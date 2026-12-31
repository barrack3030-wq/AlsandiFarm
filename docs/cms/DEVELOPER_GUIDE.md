# Panduan Developer

## Arsitektur
```
/admin/ (Pages) ──POST JSON──> Apps Script Web App ──REST──> repo privat: data/ (master, draf), backups/
website (Pages) <── data/*.json, halaman statis, sitemap <── repo publik (hanya konten tayang)
```
Berbeda dari "satu repo" pada spesifikasi: draf di repo publik bisa dibaca siapa saja, jadi data master dipisah.

## File backend
`Code` (doGet/doPost) · `Config` · `Auth` · `Api` (rute + RBAC) · `GitHubAPI` · `Database` (getJSON, saveJSON, updateJSON, deleteJSON, validateJSON, backupJSON) · `Products` · `Articles` · `Gallery` · `WebsiteContent` · `ImageStorage` · `Publisher` · `Backup` · `Utilities`

## API
`POST {action, payload, token, ts, nonce}` → `{ok, data}` atau `{ok:false, error:{code,message}}`.
`CacheService` menyimpan nonce dan penghitung login.

## Keamanan
- PBKDF2-HMAC-SHA256, 150.000 iterasi, salt per akun + pepper di Script Properties. Ini di bawah rekomendasi OWASP (600.000) demi waktu respons Apps Script; naikkan `PBKDF2_ITERATIONS` jika waktu login masih nyaman, lalu reset sandi.
- Sesi: token acak (hanya hash disimpan), 2 jam tidak aktif atau 7 hari bila "Ingat saya".
- CSRF: tidak memakai cookie; token dikirim di body. Anti-replay: nonce + cap waktu.
- Rate limit per username (Apps Script tidak memberi IP). Akibatnya orang lain bisa mengunci akun selama 15 menit.
- Token GitHub hanya di Script Properties; panel developer hanya bisa menimpa, tidak membaca.
- Siapa pun yang bisa mengedit proyek Apps Script dapat membaca Script Properties. Jangan bagikan proyek ke klien.
- PropertiesService hanya untuk konfigurasi, hash akun, sesi, dan log ringkas (30 aktivitas, 25 error).

## Reset akun
- Klien: panel Developer → Reset password klien.
- Developer: isi lagi `SETUP_DEV_USER` + `SETUP_DEV_PASSWORD`, jalankan `setup`.

## Tes
```bash
cd backend
node --test tests/backend.test.js
cd tests && python3 -I e2e.py   # perlu playwright, pillow, chromium
```
Tes memakai **tiruan** GitHub dan layanan Apps Script. Perilaku di layanan asli (CORS, kuota, kecepatan, deploy Pages) harus diuji dengan checklist di INSTALLATION.md.

## Batasan yang diketahui
- Gambar draft ada di repo publik (nama file bisa ditebak). Gambar terhapus tetap ada di riwayat Git.
- Setiap simpan melakukan banyak panggilan GitHub, sehingga perlu beberapa detik; melambat seiring bertambahnya konten.
- Progres unggah per tahap, bukan persen byte: pelacakan byte memicu preflight CORS yang tidak didukung Apps Script.
- Daftar gambar per folder dibatasi 1.000 file oleh Contents API.
- Belum ada crop/putar foto; "ganti" berarti unggah ulang. Gambar yang diganti bisa tertahan cache beberapa menit.
- Riwayat pesanan belum ada. Bila dibuat, gunakan penyimpanan privat, bukan repo publik.
