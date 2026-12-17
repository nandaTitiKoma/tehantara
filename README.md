# Website Company Profile & Katalog — PT Teknologi Handal Nusantara (React Version)

Website resmi profil perusahaan dan promosi penjualan alat serta jasa otomasi industri untuk **PT Teknologi Handal Nusantara**. Proyek ini telah berhasil dimigrasikan menjadi aplikasi **React 18** berbasis **Vite**, menghasilkan performa tinggi, struktur modular, dan kemudahan pengembangan lebih lanjut.

---

## 📁 Struktur Direktori Proyek

```
/
├── index.html                   # HTML Entry Point (Vite)
├── index.vanilla.html           # Cadangan versi HTML statis asli
├── vite.config.js               # Konfigurasi Vite
├── package.json                 # Konfigurasi dependensi & scripts
├── public/
│   └── assets/                  # Aset gambar, logo, ilustrasi, panel foto & icon SVG
├── src/
│   ├── main.jsx                 # Entry point JavaScript React
│   ├── App.jsx                  # Komponen utama yang menyatukan seluruh section
│   ├── data/                    # Konfigurasi & Basis Data Modular
│   │   ├── companyConfig.js     # Data terpusat: WhatsApp, Telepon, Email, Alamat, Jam Kerja
│   │   ├── productsData.js      # Database 18 produk otomasi lengkap dengan spesifikasi & galeri
│   │   ├── servicesData.js      # 6 Layanan rekayasa otomasi
│   │   ├── advantagesData.js    # 5 Nilai keunggulan perusahaan
│   │   ├── industriesData.js    # 6 Sektor industri yang dilayani
│   │   ├── projectsData.js      # Portofolio proyek & hasil riil
│   │   └── testimonialsData.js  # Testimoni kepuasan klien
│   ├── components/              # Komponen UI React
│   │   ├── Header.jsx           # Navbar sticky, active link spy, mobile drawer
│   │   ├── Hero.jsx             # Hero section dengan headline & CTA
│   │   ├── StatsCounter.jsx     # Penghitung angka statistik interaktif
│   │   ├── About.jsx            # Profil perusahaan, visi & misi, nilai utama
│   │   ├── Services.jsx         # Kartu layanan & integrasi
│   │   ├── Products.jsx         # Katalog produk, live search, filter kategori & badge
│   │   ├── ProductDetailModal.jsx # Modal spesifikasi lengkap, slider galeri & order via WA
│   │   ├── Advantages.jsx       # Keunggulan kompetitif perusahaan
│   │   ├── Industries.jsx       # Grid sektor industri
│   │   ├── Projects.jsx         # Kartu portofolio proyek
│   │   ├── Testimonials.jsx     # Slider testimoni klien otomatis
│   │   ├── CtaBanner.jsx        # Banner ajakan konsultasi
│   │   ├── Contact.jsx          # Formulir tervalidasi dengan opsi kirim WA / Email
│   │   ├── Footer.jsx           # Footer lengkap, tautan cepat, dan copyright
│   │   ├── FloatingWhatsApp.jsx # Tombol WhatsApp mengambang dengan tooltip
│   │   ├── BackToTop.jsx        # Tombol kembali ke atas dengan smooth scroll
│   │   └── ScrollProgressBar.jsx# Indikator progress scroll halaman
│   └── styles/                  # File styling modular
│       ├── style.css            # Desain utama, tipografi, tema warna, responsive
│       ├── modern-theme.css     # Layer efek modern, glowing, glassmorphism
│       ├── polish.css           # Layer polesan visual profesional
│       └── modal-slider.css     # Styling slider galeri modal produk
└── README.md                    # Dokumentasi penggunaan proyek
```

---

## 🚀 Cara Menjalankan Website (React + Vite)

Pastikan **Node.js** (versi 18 ke atas) telah terpasang di komputer Anda.

### 1. Menjalankan Server Pengembangan (Development Mode)
Jalankan perintah berikut di terminal:
```bash
npm run dev
```
Buka browser di alamat:
```
http://localhost:3000/
```
Website akan dimuat dengan fitur *Hot Module Replacement (HMR)* — setiap perubahan kode yang Anda simpan akan langsung diperbarui otomatis di browser tanpa reload penuh.

### 2. Membangun Versi Produksi (Production Build)
Untuk menghasilkan file siap rilis/hosting:
```bash
npm run build
```
File hasil kompilasi yang dioptimasi dan di-minify akan berada di dalam folder `dist/`.

### 3. Menguji Hasil Build (Preview Mode)
Untuk melihat tampilan hasil build lokal sebelum diunggah ke server:
```bash
npm run preview
```

---

## ⚙️ Cara Mengubah Data Perusahaan & Konten

Website ini dirancang secara modular dan mudah dikelola melalui folder `src/data/`:

### 1. Mengubah Kontak, WhatsApp, Email, & Alamat
Buka file `src/data/companyConfig.js`:
```javascript
export const COMPANY_CONFIG = {
  name: "PT Teknologi Handal Nusantara",
  whatsappNumber: "6282294242174", // Nomor WhatsApp (diawali 62)
  phoneDisplay: "+62 822-9424-2174",
  phoneRaw: "+6282294242174",
  email: "info@teknologihandal.co.id",
  salesEmail: "sales@teknologihandal.co.id",
  address: "Jl. Bengawan Ujung No. 353A, Dusun 3 Medan Krio, Kec. Sunggal, Kab. Deli Serdang, Sumatera Utara 20352",
  workingHours: "Senin - Jumat: 08.00 - 17.00 WIB",
  // ...
};
```
> Mengubah data di atas akan otomatis memperbarui tombol WhatsApp melayang, tombol konsultasi, teks telepon di header/footer, dan pesan formulir!

### 2. Menambah atau Mengubah Katalog Produk
Buka file `src/data/productsData.js`. Anda dapat mengubah spesifikasi, foto galeri, model, fitur, atau menambah produk baru ke dalam array `PRODUCTS_DATA`.

### 3. Mengubah Layanan, Proyek, atau Testimoni
Buka masing-masing file di `src/data/`:
- `servicesData.js`: Mengubah layanan rekayasa
- `projectsData.js`: Mengubah portofolio dan hasil proyek
- `testimonialsData.js`: Mengubah ulasan klien

---

## 💡 Fitur Utama React

- **Komponen Modular**: Setiap section terbagi rapi dalam komponen mandiri di `src/components/`.
- **State Management & Reaktivitas**: Filter kategori dan live search produk bekerja instan tanpa reload.
- **Swipeable & Clickable Gallery Modal**: Modal detail produk mendukung interaksi touch swipe di HP dan drag mouse di desktop.
- **Validasi Formulir Interaktif**: Pengecekan input real-time dengan opsi redirect langsung ke WhatsApp atau email.
- **Performa Cepat**: Dibangun dengan Vite yang sangat ringan dan waktu build hanya ~1.6 detik.
