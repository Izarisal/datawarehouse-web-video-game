# Penjualan Video Game 1995–2015

Apakah platform dengan game terbanyak juga mencatat penjualan tertinggi? **DS unggul empat catatan atas PS2**, tetapi PS2 memimpin penjualan global dengan 1.233,46 juta unit.

Situs interaktif berbahasa Indonesia ini menyajikan hasil proyek Data Warehouse Kelompok 4, Politeknik Caltex Riau. Pembaca dapat menelusuri **15.493 catatan** dengan total penjualan **8.089,58 juta unit** berdasarkan tahun rilis, genre, platform, dan penerbit.

![Halaman utama dengan dua cakram yang menandai puncak penjualan pada 2008 dan jumlah game pada 2009](audit/desktop.png)

[Tampilan ponsel](audit/mobile.png) · [Tampilan tablet](audit/tablet.png) · [Halaman lengkap](audit/full.png)

## Menjalankan situs

1. Unduh repositori melalui **Code → Download ZIP**, lalu ekstrak berkasnya.
2. Buka `site/index.html` di peramban modern.

Seluruh data, font, dan skrip tersedia di folder `site`. Situs bisa dijalankan secara luring tanpa instalasi atau server lokal.

## Temuan utama

| Dimensi | Penjualan global tertinggi (juta unit) | Jumlah catatan terbanyak |
| --- | ---: | ---: |
| Tahun rilis | 2008 · 678,90 | 2009 · 1.431 |
| Genre | Action · 1.631,44 | Action · 3.048 |
| Platform | PS2 · 1.233,46 | DS · 2.131 |
| Penerbit | Nintendo · 1.411,44 | Electronic Arts · 1.316 |

**Cara membaca angka**

Tahun mengacu pada waktu rilis. Angka 678,90 juta unit mencakup penjualan global game yang dirilis pada 2008. Data tidak mencatat kapan pembelian terjadi. Satu baris mewakili satu game pada satu platform, sehingga satu judul yang dirilis di beberapa platform dapat terhitung beberapa kali.

## Menjelajahi data

- **[Tren tahunan](audit/grafik.png)** — Arahkan penunjuk, ketuk, atau gunakan tombol Tab pada titik grafik untuk melihat kedua ukuran. Pilih **Tabel** untuk membaca seluruh 21 tahun.
- **[Peringkat](audit/peringkat.png)** — Pilih genre, platform, atau penerbit. Setiap ukuran memiliki urutan sendiri. Grafik menampilkan semua genre atau 10 platform dan penerbit teratas untuk masing-masing ukuran.
- **[Perbandingan](audit/banding.png)** — Lihat kedua ukuran untuk kelompok yang sama, diurutkan berdasarkan penjualan. Panjang batang merah dan emas mengikuti nilai maksimum masing-masing ukuran.
- **[Arsip rilisan](audit/filter.png)** — Gabungkan empat filter dengan pencarian teks, pilih judul kolom untuk mengurutkan hasil, lalu telusuri 10 baris per halaman.

Coba pilih **2006**, **Sports**, **Wii**, dan **Nintendo** di arsip. Dua catatan yang muncul memiliki total penjualan 82,97 juta unit. Filter hanya memengaruhi tabel dan ringkasannya. **Unduh CSV** selalu menyertakan seluruh 15.493 catatan.

## Dari data mentah ke visualisasi

Data bersumber dari [Video Game Sales di Kaggle](https://www.kaggle.com/datasets/gregorut/videogamesales). Kelompok 4 menggunakan metode Kimball untuk menentukan proses bisnis, tingkat detail, dimensi, dan ukuran penjualan.

1. **Ekstraksi** — Tableau Prep membaca `vgsales.csv`.
2. **Transformasi** — Tim menghapus nama game, peringkat, dan rincian penjualan wilayah. Tahun kosong diberi tanggal pengganti 01/01/1979. Penerbit N/A dan Unknown digabung menjadi “Tidak Diketahui”.
3. **Pemuatan dan analisis** — Hasil ETL berisi 16.598 baris. Batas tahun rilis 1995–2015 menyisakan 15.493 catatan untuk delapan lembar kerja Tableau dan situs ini.

[Skema bintang](audit/metode.png) menghubungkan fakta penjualan dengan empat dimensi. Setiap baris memiliki `Jumlah_Game = 1`. Situs menjumlahkan `Total_Penjualan` dalam satuan 0,01 juta unit agar perhitungan desimal tetap konsisten. [Angka acuan](audit/angka.json) memuat hasil agregasi per dimensi.

Grafik di situs dibuat dengan TypeScript, HTML, dan SVG dari data lokal. Situs tidak memerlukan koneksi ke Tableau.

## Pengembangan

| Berkas | Fungsi |
| --- | --- |
| [site/index.html](site/index.html) dan [site/style.css](site/style.css) | Isi halaman, tipografi, dan tata letak responsif |
| [src/charts.ts](src/charts.ts) | Agregasi, grafik, peringkat, dan perbandingan |
| [src/app.ts](src/app.ts) | Navigasi, arsip, ekspor CSV, serta animasi GSAP dan ScrollTrigger |
| [src/art.ts](src/art.ts) | Ilustrasi cakram berdasarkan tahun dan nilai puncak |
| [src/data.py](src/data.py) | Validasi sumber dan pembuatan data situs |

### Kompilasi TypeScript

Jalankan perintah berikut dari akar proyek dengan Node.js. Lewati instalasi jika TypeScript 6 sudah tersedia di proyek atau terdeteksi dari VS Code di Windows.

```sh
npm install --no-save --package-lock=false typescript@6.0.3
node build.cjs
```

Edit berkas di `src/` untuk mengubah logika situs. [Skrip build](build.cjs) menghasilkan `site/app.js` sesuai [tsconfig.json](tsconfig.json). Secara bawaan, build memeriksa jumlah baris dan total penjualan dalam `site/data.js`.

### Membuat ulang data dari sumber asli

Langkah opsional ini membutuhkan Python 3.10 atau lebih baru melalui perintah `python` dan dua berkas yang tidak disertakan dalam repositori.

- `Kelompok4 tabdesk.twbx`
- `Kelompok_4_Clean_Output_ETL_UAS_DW.csv`

Letakkan keduanya di akar proyek dan jalankan kembali `node build.cjs`. Skrip memeriksa delapan lembar kerja, mencocokkan kedua CSV, lalu menulis ulang `site/data.js` dan `audit/angka.json`. Jika hanya satu berkas sumber tersedia, build akan gagal.

### Pengujian

```sh
npm install --prefix audit
node audit/browser.mjs
```

Pengujian memakai Playwright Core dan axe-core. Skrip mencari Chrome atau Edge di lokasi standar Windows. Untuk lokasi lain, arahkan variabel lingkungan `BROWSER_PATH` ke berkas aplikasi Chromium.

[Laporan pengujian](audit/hasil.json) mencakup 106 nilai grafik, empat indikator utama, interaksi arsip, unduhan CSV, navigasi keyboard, aksesibilitas otomatis, dan 21 lebar layar simulasi.

## Tim proyek

**Aisyah Wulandari dan M. Aditya Alsirazi**

Kelompok 4 · Data Warehouse · Politeknik Caltex Riau · 2026
