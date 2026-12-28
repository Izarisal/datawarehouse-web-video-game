# Penjualan Video Game · Kelompok 4

Buka [site/index.html](site/index.html) di peramban modern atau salin seluruh direktori `site` untuk dibagikan. Situs dapat dibuka tanpa server dan koneksi internet. Tautan sumber Kaggle memerlukan internet.

## Build

Jalankan `node build.cjs` dengan Node.js dan TypeScript 6. Skrip mencari TypeScript di proyek atau instalasi VS Code di Windows. Versi yang diuji adalah 6.0.3.

- [src/art.ts](src/art.ts) menggambar dua cakram dengan tahun dan nilai puncak dari data. [src/charts.ts](src/charts.ts) mengelompokkan catatan dan menampilkan grafik. [src/app.ts](src/app.ts) mengatur arsip, unduhan, navigasi, dan animasi. Ketiganya dikompilasi menjadi [site/app.js](site/app.js) sesuai urutan di [tsconfig.json](tsconfig.json).
- HTML dan CSS disunting langsung di `site`. Anton dan Instrument Sans beserta lisensinya ada di `site/fonts`. GSAP 3.15.1 dan ScrollTrigger ada di `site/vendor`. Preferensi pengurangan gerakan menonaktifkan animasi.
- Jika kedua sumber asli tidak tersedia, build memeriksa jumlah catatan dan total penjualan dalam `site/data.js`, lalu memakai berkas tersebut tanpa mengubahnya. Pemeriksaan ini tidak mencocokkan ulang data dengan workbook.
- Untuk membuat ulang data, letakkan `Kelompok4 tabdesk.twbx` dan `Kelompok_4_Clean_Output_ETL_UAS_DW.csv` di akar proyek. Pastikan `python` mengarah ke Python ≥3.10. Build menjalankan [src/data.py](src/data.py) untuk memeriksa workbook, mencocokkan kedua CSV, dan menulis `site/data.js` serta [audit/angka.json](audit/angka.json). Jika hanya satu sumber tersedia, build akan gagal.

## Visualisasi dan Tableau

Grafik lokal menggunakan SVG dan HTML. Bagian `.dashboard` memuat tren, peringkat dan perbandingan. Ketika dasbor Tableau telah diterbitkan, elemen `tableau-viz` atau `iframe` dapat ditambahkan di dalam bagian ini. Atur tinggi dan tata letak untuk perangkat berbeda pada visualisasi yang disematkan. CSS situs hanya mengatur wadah luarnya. Belum ada koneksi ke Tableau.

## Pemeriksaan data

Menurut pemeriksaan awal proyek, dua CSV memuat 16.598 baris yang sama setelah penyamaan tahun rilis dan format desimal. Periode 1995–2015 pada delapan worksheet menyisakan 15.493 catatan. Penjualan dijumlahkan sebagai bilangan bulat dalam satuan 0,01 juta unit. Jumlahnya 808.958 satuan tersebut, setara dengan 8.089,58 juta unit. Salah ketik 8.098,58 di Gambar 3.23 sudah dikoreksi pada dashboard akhir dalam laporan.

| Ukuran | Hasil |
| --- | --- |
| Penjualan tertinggi | 2008 · 678,90 juta unit |
| Catatan terbanyak | 2009 · 1.431 catatan · 667,30 juta unit |
| Genre | Action · 3.048 catatan · 1.631,44 juta unit |
| Platform | PS2 · 1.233,46 juta unit. DS unggul 4 catatan atas PS2 |
| Penerbit | Nintendo · 1.411,44 juta unit. Electronic Arts · 1.316 catatan |

### Cara membaca hasil

- Apakah tahun menunjukkan waktu pembelian? Tahun menunjukkan waktu rilis. Situs menjelaskan batasan ini.
- Apakah satu baris adalah satu judul unik? Nama telah dibuang sehingga ukuran yang dapat dipertanggungjawabkan adalah jumlah catatan.
- Apakah dua peringkat memakai anggota Top 10 yang sama? Masing-masing worksheet mengurutkan ukurannya secara mandiri setelah filter tahun. Panel perbandingan tambahan memilih berdasarkan penjualan dan menampilkan jumlah game untuk kelompok yang sama.
- Apa yang berubah ketika filter diterapkan? Filter dan pencarian berlaku untuk tabel arsip serta ringkasannya. Pilih judul kolom untuk mengurutkan seluruh hasil sebelum pembagian halaman. Grafik, angka kunci, dan unduhan CSV mencakup seluruh periode.


## Audit visual dan fungsi

Jalankan `npm install --prefix audit`, kemudian `node audit/browser.mjs`. Playwright Core dan axe-core hanya dipakai untuk pengujian. Pengujian mencari Chrome atau Edge di lokasi standar Windows. Variabel lingkungan `BROWSER_PATH` dapat menunjuk ke executable Chromium lain.

Audit mencocokkan 106 nilai grafik dengan [angka acuan](audit/angka.json) dan empat angka kunci dengan hasil laporan. Audit juga memeriksa isi CSV yang diunduh saat filter aktif, navigasi, keyboard, sentuhan, tooltip, pergantian tampilan, pencarian, pengurutan, paginasi, hasil kosong, reset, menu ponsel, aksesibilitas otomatis dan tampilan tanpa GSAP. Layar ponsel dan tablet disimulasikan. Lihat [hasil uji](audit/hasil.json).

[Sebelum desain ulang](audit/before.png) · [Halaman lengkap](audit/full.png) · [Desktop](audit/desktop.png) · [Tablet](audit/tablet.png) · [Ponsel](audit/mobile.png) · [Tren dan tooltip](audit/grafik.png) · [Tabel tahunan](audit/annual-table.png) · [Peringkat](audit/peringkat.png) · [Perbandingan](audit/banding.png) · [Filter](audit/filter.png) · [Metode](audit/metode.png)

## Panduan desain

[Riwayat sumber panduan lokal](audit/skills.json). Peninjauan komposisi, tipografi, hierarki dan aksesibilitas menggunakan frontend-design, avoid-ai-design, canvas-design, emil-design-eng dan web-design-guidelines. Panduan gsap-core, gsap-timeline, gsap-scrolltrigger dan gsap-performance diterapkan pada urutan pembuka dan animasi satu kali. Grill-me dan grilling digunakan untuk memeriksa asumsi terhadap data. Agent-browser digunakan untuk merekam tampilan awal. Caveman hanya diterapkan pada ringkasan pengerjaan.
