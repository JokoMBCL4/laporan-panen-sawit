# Laporan Panen Sawit

Aplikasi web sederhana untuk pemilik kebun sawit kecil yang kebunnya jauh dan dikelola orang kepercayaan. Pengelola mengisi laporan penjualan TBS dari HP, pemilik memantau hasil dan saldo kas dari mana saja.

Berjalan di **Cloudflare Workers + D1** (paket gratis cukup). Data tersimpan di akun Cloudflare Anda sendiri.

> **Semua angka, nama, dan data di repo ini serta di halaman demo adalah data contoh.** Tarif Rp200/kg (upah panen) dan Rp30/kg (muat dan angkut) hanyalah nilai contoh, bisa diubah pemilik di Pengaturan.

## Coba demo

Halaman demo hanya berisi data fiktif, tidak menulis ke database, dan tidak perlu PIN:

- Tampilan pengelola: https://laporan-panen.jkktusbe.workers.dev/demo/lapor
- Tampilan pemilik: https://laporan-panen.jkktusbe.workers.dev/demo

Tombol kirim di demo sengaja tidak menyimpan apa pun.

## Masalah yang dipecahkan

Pemilik kebun yang jauh sulit mengontrol penjualan dan uang kas: nota tercecer, angka tidak cocok, dan tidak ada aturan lapor yang jelas. Aplikasi ini membuat setiap penjualan punya laporan, foto nota, dan hitungan hasil bersih yang sama untuk pengelola dan pemilik.

## Siapa penggunanya

| Pengguna | Yang dilakukan | Cara masuk |
|---|---|---|
| **Pengelola** (orang di kebun) | Mengisi laporan penjualan dan mencatat uang masuk/keluar dari HP | Link khusus (berisi kode acak), tanpa PIN |
| **Pemilik** | Melihat rekap, saldo kas, tanda kejanggalan; mengubah tarif; membatalkan catatan salah | Halaman `/pemilik` dengan PIN 6 angka |

## Fitur yang sudah jalan

- **Form laporan 5 langkah** dengan foto nota peron (wajib) dan foto buah di TPH (opsional, maksimal 3).
- **Hasil bersih otomatis**: pendapatan dikurangi upah panen, muat dan angkut, serta biaya lain yang ada foto buktinya. BJR (berat per janjang) dihitung otomatis.
- **Peringatan angka tidak wajar**, misalnya berat per janjang di luar kebiasaan.
- **Laporan ke WhatsApp**: setelah disimpan, WhatsApp terbuka dengan laporan siap kirim.
- **Catat uang Masuk / Keluar** kapan saja, dan **saldo kas berjalan** (hasil bersih penjualan + uang masuk - uang keluar).
- **Buku kas** di sisi pengelola (hanya dilihat) dan **halaman pemilik** (rekap bulanan, per panen, kas, grafik, pengaturan, ekspor CSV).
- Beberapa rit per hari, **no. slip peron** wajib dan hanya boleh dipakai sekali (mencegah laporan dobel).
- **Beberapa kebun**: daftar kebun di Pengaturan, laporan diberi label kebun, saldo kas tetap satu.
- **Tanpa hapus permanen**: catatan salah hanya bisa **dibatalkan** pemilik (tetap tampil, dicoret, tidak dihitung).
- **Aman saat sinyal lemah**: isian dan foto tersimpan di HP, dikirim manual saat sinyal ada. Kirim ulang tidak membuat data dobel.
- **Bisa dipasang di layar utama HP** (tanpa service worker, tidak menyimpan data di perangkat selain draf isian).

## Fitur yang sengaja ditunda

- Rincian biaya pupuk, semprot, dan pruning per jenis.
- Kategori pada catatan uang masuk/keluar.
- Kolom saldo awal tersendiri (sementara: catat sebagai uang masuk).
- Catatan uang di ekspor CSV (saat ini hanya laporan penjualan).

## Cara pakai

### Untuk pengelola

1. Buka link yang diberikan pemilik. Disarankan dipasang di layar utama (ikuti kotak "Pasang di layar utama HP").
2. Tab **Lapor**: isi nama, tanggal, no. slip, jumlah janjang, berat netto, potongan, dan harga dari nota peron.
3. Ambil foto nota (wajib). Foto buah di TPH boleh ditambah.
4. Tambahkan biaya lain hanya jika ada foto bukti.
5. Tekan **KIRIM LAPORAN**. WhatsApp terbuka dengan laporan siap kirim, tekan kirim.
6. Uang di tangan pengelola: tekan **Catat uang masuk / keluar**. `MASUK` = uang yang Anda terima. `KELUAR` = uang yang Anda bayarkan.
7. Tab **Buku kas** menampilkan semua catatan dan saldo berjalan.

### Untuk pemilik

1. Buka `/pemilik`. Pertama kali: masukkan kode pemasangan, buat PIN 6 angka, dan isi nomor WhatsApp tujuan.
2. Salin **link pengelola** dari Pengaturan dan kirim ke pengelola (jaga kerahasiaannya; bisa dibuat ulang lewat link baru).
3. Pantau rekap per bulan dan per panen, tanda kejanggalan, saldo kas, dan grafik.
4. Ubah tarif dan daftar kebun di **Pengaturan**.
5. Catatan atau laporan yang salah: tekan **Batalkan**.

## Pasang di Cloudflare sendiri

Butuh akun Cloudflare gratis dan Node.js.

```bash
git clone https://github.com/JokoMBCL4/laporan-panen-sawit.git
cd laporan-panen-sawit
npm install
npx wrangler login

# 1. Buat database D1, lalu salin database_id yang tampil ke wrangler.toml
npx wrangler d1 create kebun-panen

# 2. Ganti GANTI_DENGAN_ID_D1_ANDA di wrangler.toml dengan id tadi

# 3. Pasang kode setup sebagai secret (pilih sendiri, jangan ditulis di file)
npx wrangler secret put SETUP_CODE

# 4. Pasang aplikasi
npx wrangler deploy
```

Tabel database dibuat otomatis saat aplikasi pertama kali diakses. Buka `https://laporan-panen.<subdomain-anda>.workers.dev/pemilik` dan selesaikan pemasangan awal (kode setup, PIN, nomor WhatsApp).

### Uji di komputer sendiri

```bash
npm run dev                    # server lokal di http://localhost:8799
node test/test.mjs             # uji API (jalankan pada database lokal yang baru)
BASE_URL=http://localhost:8799 node test/ui-banner.mjs
```

Untuk uji lokal, kode setup uji `TEST1234` dan PIN uji `123456` hanya dipakai skrip uji. Jangan dipakai di aplikasi sungguhan. Hapus folder `.wrangler` untuk mengulang dari database kosong.

## Keamanan dan privasi

- **Jangan mengunggah** `.dev.vars`, `.env`, isi database, ekspor CSV, atau foto nota. Semuanya sudah ada di `.gitignore`.
- Link pengelola berisi kode acak 32 karakter dan memberi hak mengisi laporan. Perlakukan seperti kata sandi.
- PIN pemilik disimpan dalam bentuk hash, dengan penguncian setelah 5 kali salah.
- Halaman demo hanya memakai data fiktif yang dibuat di kode.

## Batasan yang diketahui

- Foto nota hanya bisa dicocokkan dengan nota asli saat pemilik datang ke kebun. Tidak ada pembanding otomatis dari peron.
- Kirim ke WhatsApp memakai tautan `wa.me` dan dikirim manual oleh pengelola; aplikasi tidak bisa memastikan pesan benar-benar terkirim.
- Pemasangan di layar utama iPhone baru diuji lewat simulasi. Di iPhone, aplikasi layar utama memakai penyimpanan terpisah dari Safari sehingga draf isian tidak ikut terbawa.
- Mengganti nama kebun tidak mengubah nama pada laporan lama.
- Tampilan sudah dicoba di Android (Chrome); belum diuji di banyak merek HP.
- Kode Worker disimpan dalam satu file besar (`src/worker.js`) dengan halaman HTML di dalamnya; belum dipecah per modul.

## Struktur

```
src/worker.js     Worker: API, halaman pengelola dan pemilik, demo
wrangler.toml     Konfigurasi Cloudflare (isi placeholder GANTI_DENGAN_...)
.dev.vars.example Contoh variabel lokal (salin ke .dev.vars)
assets/           Skrip dan ikon aplikasi
test/             Skrip uji
```
