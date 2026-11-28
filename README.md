# Worth Eat - Company Profile

Website company profile sederhana untuk UMKM jajanan rumahan **Worth Eat**, dibuat dengan **Vue 3 + Vite**.  
Project ini masih berjalan di lokal, tanpa database, dan siap di-deploy ke **Vercel**.

## Fitur

- Landing page company profile (Hero, Tentang, Menu, Galeri, Kontak)
- Logo toko digunakan di navbar dan footer dari `public/images/logo.jpeg`
- Kategori menu disesuaikan dengan jajanan yang dijual (Pangsit, Cireng, Dimsum, Lainnya)
- Form pemesanan yang meneruskan detail pesanan ke WhatsApp
- Responsif untuk desktop dan mobile
- Tanpa database / backend

## Menjalankan di Lokal

1. Install dependencies:
   ```bash
   npm install
   ```
2. Jalankan development server:
   ```bash
   npm run dev
   ```
3. Buka URL yang ditampilkan di terminal (biasanya `http://localhost:5173`).

## Build Production

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

1. Push project ini ke repository Git (GitHub/GitLab/Bitbucket).
2. Import project di [Vercel](https://vercel.com/new).
3. Vercel biasanya otomatis mendeteksi **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## Gambar

- Logo: `public/images/logo.jpeg`
- Foto menu: `public/images/menu/` (dan salinannya di `public/images/gallery/`)
- Poster harga: `public/images/harga-menu.jpeg`

Data menu, kategori, dan teks website ada di `src/data/content.js`.  
Beberapa foto belum diketahui namanya, sehingga ditampilkan sebagai **"Menu Tidak Diketahui"** dengan harga menyesuaikan konfirmasi via WhatsApp.

## Struktur Penting

```text
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── App.vue                 # Root layout, menggabungkan semua section
    ├── main.js
    ├── style.css               # Global style
    ├── components/             # Section terpisah per komponen
    │   ├── NavBar.vue
    │   ├── HeroSection.vue
    │   ├── AboutSection.vue
    │   ├── MenuSection.vue
    │   ├── GallerySection.vue
    │   ├── ContactSection.vue
    │   └── SiteFooter.vue
    ├── composables/
    │   └── useScrollToSection.js
    │   └── useCart.js
    └── data/
        └── content.js          # Data statis menu, dll.
```

## Penjelasan Interaksi & Alur Data

Karena belum ada database/backend, semua interaksi berjalan di sisi frontend (browser).

| Interaksi | Lokasi | Alur saat ini | Tujuan data |
|---|---|---|---|
| Navigasi menu / tombol CTA | `NavBar.vue`, section lain | Klik tombol/link -> `scrollToSection()` mencari elemen `#id` -> browser scroll halus ke section tujuan | Tidak ada data dikirim; hanya navigasi di halaman |
| Filter menu | `MenuSection.vue` | Klik kategori -> state `activeMenu` berubah -> `computed` memfilter `menuItems` | Data hanya di state lokal komponen |
| Pilih menu | `MenuSection.vue`, `useCart.js` | Klik "Pesan Menu Ini" -> menu masuk keranjang lokal | Data hanya di state lokal |
| Form pemesanan | `ContactSection.vue` | User isi form -> klik "Kirim ke WhatsApp" -> pesan berisi daftar pesanan dibuka di WhatsApp | **Tidak dikirim ke server/database**. Pesan dibuat di browser |

Nomor WhatsApp diambil dari file `.env` (`VITE_WHATSAPP_NUMBER` dan `VITE_WHATSAPP_DISPLAY`).
