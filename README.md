# Kantong — Ceklist Bawaan Manggung

Aplikasi ceklist barang bawaan manggung yang dikelompokkan **per kantong**, dilengkapi 12 ikon SVG ringan, pembeda 6 warna lembut antar kantong & antar list, mode terang & mode backstage (gelap redup), serta siap dipasang di layar utama iPhone sebagai Web App (PWA) offline.

## Fitur Utama
- **Ikon & warna per kantong:** Pilih 12 ikon minimalis (Gitar, Audio, Kabel, Mic, Pedal, Pick, Daya, Tas, Pouch, Ransel, Baju, Kunci) dan 6 warna kalem (Sage, Terracotta, Slate, Ochre, Plum, Clay) lengkap dengan *live preview* dan tebakan ikon otomatis saat mengetik nama kantong.
- **Warna tema antar list:** Tiap list utama (*Manggung*, *Latihan*, dll.) punya warna penanda sendiri dan menampilkan titik-titik warna kantong di dalamnya pada menu daftar.
- **Ceklist cepat & tanpa lompat:** Tambah barang langsung dari tiap kantong, atur jumlah (`×2`), catatan lokasi detail, atau pindahkan barang antar kantong.
- **Reset berulang + Undo:** Kosongkan semua centang sekaligus atau per satu kantong tanpa menghapus daftar barang.
- **Multi-list & cadangan data:** Buat daftar lain, duplikasi list, serta **Ekspor / Impor JSON** (data lama otomatis tetap terbaca dan langsung diberi ikon & warna).
- **Mode Backstage:** Warna gelap redup hangat agar nyaman dipakai di belakang panggung yang minim cahaya.
- **Tersimpan lokal & offline:** Semua data disimpan otomatis di `localStorage` perangkat (tidak dikirim ke GitHub atau server mana pun). Dilengkapi `manifest.json` dan Service Worker (`sw.js`) agar tetap terbuka meski mode pesawat.

## Cara Deploy / Update di GitHub Pages
1. Untuk pertama kali: buat repositori baru **Public** di GitHub (misal `ceklist-manggung`), upload semua file langsung ke **root**, lalu aktifkan **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
2. Untuk update versi baru: upload ulang `index.html`, `sw.js`, dan `README.md` (menimpa file lama) lalu klik **Commit changes**. Cache Service Worker otomatis naik ke `v2`.

## Cara Pasang di iPhone (Safari)
1. Buka URL GitHub Pages di **Safari** sambil terhubung internet saat pembukaan pertama.
2. Tap ikon **Share** → **Add to Home Screen**.
3. Pastikan opsi **Open as Web App** aktif (bila muncul), beri nama **Kantong**, lalu tap **Add**.
