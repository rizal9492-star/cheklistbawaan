# Kantong — Ceklist Bawaan Manggung

Aplikasi ceklist barang bawaan manggung yang dikelompokkan **per kantong**, ringan, mendukung mode terang & mode backstage (gelap redup), dan siap dipasang di layar utama iPhone sebagai Web App (PWA) offline.

## Fitur Utama
- **Daftar per kantong:** Bagi barang bawaan ke tiap tas atau saku (misal *Tas Gitar*, *Pouch Audio*) lengkap dengan judul dan deskripsi lokasi simpan.
- **Ceklist cepat & tanpa lompat:** Tambah barang langsung dari tiap kantong, atur jumlah (`×2`), catatan kecil, atau pindahkan barang antar kantong.
- **Reset berulang + Undo:** Kosongkan semua centang sekaligus atau per satu kantong tanpa menghapus daftar barang.
- **Multi-list & cadangan data:** Buat daftar lain (misal *Manggung Akustik*, *Latihan*), duplikasi list, serta **Ekspor / Impor JSON**.
- **Mode Backstage:** Warna gelap redup hangat agar nyaman dipakai di belakang panggung yang minim cahaya.
- **Tersimpan lokal & offline:** Semua data disimpan otomatis di `localStorage` perangkat (tidak dikirim ke GitHub atau server mana pun). Dilengkapi `manifest.json` dan Service Worker (`sw.js`) agar tetap terbuka meski mode pesawat.

## Cara Deploy ke GitHub Pages
1. Buat repositori baru **Public** di GitHub (misal `ceklist-manggung`).
2. Upload semua file dari paket ini langsung ke **root** repositori (`index.html` harus berada sejajar di luar subfolder).
3. Buka tab **Settings → Pages**.
4. Pada **Source**, pilih **Deploy from a branch**, lalu pilih branch **`main`** dan folder **`/ (root)`**, kemudian klik **Save**.
5. Tunggu beberapa menit hingga URL `https://<username>.github.io/<nama-repo>/` aktif.

## Cara Pasang di iPhone (Safari)
1. Buka URL GitHub Pages di **Safari** (pastikan terhubung internet saat pembukaan pertama agar file offline tersimpan di cache).
2. Tap ikon **Share** → **Add to Home Screen**.
3. Pastikan opsi **Open as Web App** aktif (bila muncul), beri nama **Kantong**, lalu tap **Add**.

## Struktur File
- `index.html` — aplikasi utama (HTML, CSS, JS dalam satu file)
- `manifest.json` — identitas & ikon Web App
- `sw.js` — Service Worker untuk akses offline
- `apple-touch-icon.png` — ikon Home Screen iOS (180×180, tanpa transparansi)
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — ikon PWA
- `favicon.svg` — ikon tab browser
