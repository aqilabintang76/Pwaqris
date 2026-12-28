# Template PWA Kosong

Struktur dasar Progressive Web App yang siap dikembangkan.

## Isi folder
- `index.html` — halaman utama
- `manifest.json` — konfigurasi PWA (nama, ikon, warna tema)
- `sw.js` — service worker (membuat aplikasi bisa jalan offline)
- `styles.css` — gaya dasar (mendukung mode terang/gelap otomatis)
- `app.js` — registrasi service worker + tombol "Pasang Aplikasi"
- `icons/` — ikon placeholder (192px, 512px, dan versi maskable)

## Cara menjalankan
Service worker butuh dijalankan lewat server (bukan dibuka langsung dari file://).
Contoh cara paling mudah:

```bash
# Python
python3 -m http.server 8000

# atau Node.js
npx serve .
```

Lalu buka `http://localhost:8000` di browser.

## Yang perlu Anda ganti
1. `manifest.json` → ganti `name`, `short_name`, `theme_color`, `background_color`
2. `icons/` → ganti dengan ikon asli aplikasi Anda (ukuran sama: 192x192 & 512x512)
3. `index.html` → ganti judul, meta description, dan isi konten
4. `app.js` → tulis logika aplikasi Anda di bagian bawah file

## Deploy
Bisa langsung di-hosting di layanan statis seperti Netlify, Vercel, GitHub Pages,
atau Firebase Hosting — semua file ini sudah cukup untuk PWA yang valid
(installable + bisa diakses offline), selama disajikan lewat HTTPS.
