# Kantong — Ceklist Bawaan Manggung

Aplikasi ceklist barang bawaan manggung yang dikelompokkan **per kantong**, dilengkapi ikon SVG ringan, pembeda 6 warna lembut antar kantong & antar list, duplikasi daftar bawaan, dropdown posisi barang dengan master otomatis, drag-and-drop reorder untuk HP iOS & PC, mode backstage gelap redup, dan siap dipasang sebagai Web App (PWA) offline.

## Fitur Utama
- **Duplikasi daftar bawaan:** Klik ikon salin di samping judul list utama, di baris `Daftar Bawaan`, atau lewat menu `⋯` untuk membuat salinan daftar (dengan pilihan nama baru & kosongkan centang).
- **Dropdown posisi barang + Master Posisi otomatis:** Tiap barang punya pilihan posisi di dalam kantong (*Bagian dalam*, *Kantong depan*, *Resleting kecil*, dll.) plus opsi **`+ Tambah posisi baru...`** yang otomatis tersimpan ke **Master Posisi Barang** agar bisa dipakai ulang di barang lain. Daftar master bisa dikelola dari menu **Daftar Bawaan → Master Posisi Barang**.
- **Geser urutan (Drag & Drop):** Tekan & geser ikon titik-enam (`⋮⋮`) — atau tahan sejenak — untuk memindah urutan **daftar bawaan**, **kartu kantong**, maupun **item barang** (bahkan bisa dipindah antar kantong). Mendukung sentuhan iOS Safari dan mouse PC.
- **Ikon & warna per kantong:** 12 ikon minimalis dan 6 warna kalem (Sage, Terracotta, Slate, Ochre, Plum, Clay) lengkap dengan *live preview* dan tebakan ikon otomatis saat mengetik nama kantong.
- **Reset berulang + Undo:** Kosongkan semua centang sekaligus atau per satu kantong tanpa menghapus daftar barang.
- **Mode Backstage:** Warna gelap redup hangat untuk pemakaian di belakang panggung.
- **Tersimpan lokal & offline:** Data dan master posisi disimpan otomatis di `localStorage` perangkat (ikut tersimpan saat **Ekspor / Impor JSON**). Dilengkapi `manifest.json` dan Service Worker (`sw.js`) agar tetap terbuka saat mode pesawat.

## Cara Deploy / Update di GitHub Pages
1. Pertama kali: buat repositori baru **Public** di GitHub, upload semua 9 file langsung ke **root**, lalu aktifkan **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
2. Update versi baru: upload ulang `index.html`, `sw.js`, dan `README.md` (menimpa file lama) lalu klik **Commit changes**. Cache Service Worker otomatis naik ke `v4`. Aplikasi di Home Screen iPhone tidak perlu di-install ulang—cukup buka saat online lalu tap banner **Update** (atau buka **Daftar Bawaan → Cek & Muat Ulang Update**). Semua isian di `localStorage` tetap aman.

## Cara Pasang di iPhone (Safari)
1. Buka URL GitHub Pages di **Safari** saat terhubung internet pada kunjungan pertama.
2. Tap ikon **Share** → **Add to Home Screen**.
3. Pastikan opsi **Open as Web App** aktif (bila muncul), beri nama **Kantong**, lalu tap **Add**.
