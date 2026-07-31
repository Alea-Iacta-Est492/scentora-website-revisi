# SCENTORA — Website Toko Parfum

Website satu halaman (single scroll + beberapa tampilan) untuk toko parfum fiktif
SCENTORA. Dibangun murni dengan HTML, CSS, dan JavaScript — tanpa framework,
tanpa build tool, tanpa server. Tinggal buka `index.html` di browser.

## Struktur Folder

```
scentora/
├── index.html      → struktur halaman (semua section & view)
├── style.css       → semua tampilan/gaya (warna, font, layout, responsif)
├── script.js       → semua logika (data produk, keranjang, akun, routing, dll)
├── images/         → taruh semua foto parfum di sini
│   └── BACA-DULU.txt
└── README.md       → file ini
```

## Cara Menjalankan

Cukup buka `index.html` langsung di browser (double-click atau drag ke tab
browser). Tidak perlu instalasi apa pun.

Kalau mau menjalankan lewat local server (opsional, kadang dibutuhkan supaya
gambar/font lebih konsisten):

```bash
# dari dalam folder scentora/
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Fitur yang Sudah Ada

- **Beranda** — Hero, Produk Favorit/Best Seller, Tentang Kami, Piramida Aroma
  (notes puncak/jantung/dasar interaktif), dan Kontak
- **Produk** — daftar semua parfum, bisa dicari dan difilter per keluarga aroma
- **Halaman Detail Produk** — muncul saat produk diklik, punya URL sendiri
  (`#produk/nama-produk`) sehingga bisa di-back/forward dan dibagikan
- **Keranjang** — halaman tersendiri (`#cart`), bisa ubah jumlah dan hapus item
- **Akun (Masuk/Daftar)** — checkout mengharuskan login terlebih dahulu
- **Sidebar navigasi** slide-in dari tombol menu
- Sudah responsif untuk komputer, laptop, tablet, dan HP

## Cara Menambahkan Foto Produk Asli

Ini bagian yang paling sering ditanyakan, jadi dijelaskan detail:

### 1. Taruh file fotonya

Masukkan semua foto ke folder `images/`. Nama bebas, tapi supaya rapi
disarankan pakai nama yang sama dengan ID produk, misalnya:

```
images/noir-velours.jpg
images/rose-cendree.jpg
```

### 2. Isi linknya — **di file `script.js`**, bukan HTML atau CSS

Ini yang penting: **path/link gambar diisi di `script.js`**, tepatnya di
bagian paling atas file, pada objek data `PRODUCTS`. Setiap produk sudah
punya properti `image` yang sengaja dikosongkan:

```js
const PRODUCTS = [
  {
    id: "noir-velours",
    name: "Noir Velours",
    // ...
    image: ""   // ← isi baris ini
  },
  ...
];
```

Ubah jadi:

```js
image: "images/noir-velours.jpg"
```

Kalau fotonya online (misalnya sudah diupload ke Google Drive/Imgur/dsb),
tinggal tempel link lengkapnya:

```js
image: "https://contoh.com/foto/noir-velours.jpg"
```

### Kenapa di `script.js`, bukan `index.html` atau `style.css`?

- **HTML** cuma dipakai untuk kerangka halaman (section, tombol, container
  kosong seperti `<div id="products">`). Kartu produk, halaman detail, isi
  keranjang, dan Best Seller semuanya **dibuat otomatis oleh JavaScript**
  berdasarkan data di `PRODUCTS` — jadi kalau gambar ditaruh di HTML,
  perubahannya hanya berlaku untuk satu tempat, tidak otomatis muncul di
  kartu, detail, dan keranjang sekaligus.
- **CSS** hanya mengatur *tampilan* gambar (ukuran, cara memotong/`object-fit`,
  bayangan, dll) lewat class `.product-img` — CSS tidak menyimpan *link*
  gambar itu sendiri.
- **JavaScript** adalah satu-satunya tempat sumber data produk. Dengan
  mengisi `image` di sana, satu perubahan otomatis tampil di semua bagian
  situs: kartu Produk, Best Seller, halaman Detail, dan Keranjang.

Kalau `image` dikosongkan (`""`), situs otomatis menampilkan ilustrasi botol
SVG sebagai placeholder — jadi situs tetap terlihat rapi walau belum semua
foto siap.

## Menambah / Mengubah Produk

Masih di `script.js`, di array `PRODUCTS` yang sama. Tiap produk adalah satu
baris objek dengan field:

| Field | Keterangan |
|---|---|
| `id` | pengenal unik, dipakai di URL (huruf kecil, pakai tanda `-`) |
| `name` | nama yang tampil |
| `family` / `familyLabel` | kategori aroma untuk filter (`floral`, `woody`, `oriental`, `fresh`) |
| `notes` | ringkasan notes singkat (tampil di kartu) |
| `desc` | deskripsi panjang (tampil di halaman detail) |
| `price` | harga dalam Rupiah, angka saja |
| `color` | warna hex untuk ilustrasi botol placeholder |
| `image` | path/link foto asli (lihat bagian di atas) |
| `bestseller` | `true`/`false`, kalau `true` produk muncul di section Best Seller |

Untuk menambah produk baru, salin satu baris objek yang sudah ada, ubah
semua isinya, dan pastikan `id` tidak sama dengan yang lain.

## Tentang Sistem Akun (Login/Daftar)

Karena situs ini murni HTML/CSS/JS **tanpa server/database**, sistem akun
disimulasikan langsung di browser:

- Akun yang didaftarkan disimpan sementara di memori (variabel JavaScript)
  selama halaman terbuka.
- Kalau halaman di-refresh atau ditutup, akun yang tadi dibuat akan hilang.
- Ini cukup untuk mendemonstrasikan alur "harus login sebelum checkout",
  tapi **bukan sistem akun sungguhan** yang datanya tersimpan permanen.

Kalau nanti butuh akun yang beneran permanen (tetap ada walau website
ditutup/dibuka lagi di device lain), itu perlu backend + database sungguhan
(misalnya Firebase, Supabase, atau server sendiri) — di luar cakupan file
statis ini.

## Kustomisasi Cepat

- **Warna** — ada di `style.css`, paling atas, di dalam `:root { ... }`
  (variabel seperti `--gold`, `--ink`, `--wine`)
- **Font** — link Google Fonts ada di `<head>` pada `index.html`, nama font
  dipakai lewat variabel `--display`, `--body`, `--mono` di `style.css`
- **Ongkos kirim** — variabel `SHIPPING_FLAT` di awal `script.js`
- **Notes piramida aroma** — objek `PYRAMID_DATA` di `script.js`
