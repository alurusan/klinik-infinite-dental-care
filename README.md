# Website Klinik Infinite Dental Care Bandung

Website statis (HTML, CSS, dan JavaScript murni) untuk **Klinik Infinite Dental Care** (Gedung Lima, Jl. Sunda 55-61, Bandung), siap deploy gratis ke **Cloudflare Pages** dengan custom domain.

## Fitur Utama
- **Logo Resmi & Palet Biru-Putih Minimalis**: Diselaraskan dengan warna biru logo resmi (`#285399`) dan terverifikasi WCAG AA/AAA.
- **Booking Pilih Jadwal & WhatsApp Concierge**: Form pilih jadwal langsung di Hero dan Modal Booking dari setiap tombol promo/treatment/dokter (Nama, HP, Treatment, Preferensi Dokter, Tanggal, Jam 09.00 - 20.00 WIB) yang menyiapkan pesan WhatsApp otomatis beserta tombol salin pesan.
- **Signature Treatments & Harga Promo**: Dental Spa (`Rp 560.000`), Express White Bleaching (`Rp 2.000.000`), Penambalan Estetik (`Rp 750.000`), Veneer Gigi, PSA (Perawatan Saluran Akar), Gigi Tiruan, serta katalog layanan lengkap yang dapat dibuka-tutup.
- **32 Kasus Klinis Asli dalam Ukuran Nyaman**: Pratinjau ringkas di bagian atas halaman dan galeri 5 kolom berfilter kategori dengan Lightbox (termasuk slider Before-After interaktif untuk Dental Spa) agar tidak terasa mengganggu.
- **Asuransi, Pembayaran, Cicilan & DP**: AdMedika, BRI Life, Medilink, QRIS, Debit/Kredit, Cicilan Ringan, serta ketentuan DP 50% untuk keep promo.
- **Filter Dokter & FAQ Asli**: 6 dokter gigi dengan filter spesialisasi (`Estetik & PSA` / `Umum`) + 6 FAQ asli dari klinik.

## Cara Update Promo Bulanan
1. Edit [data/clinic-data.js](data/clinic-data.js) bagian `signaturePromos`, `bookingTreatments`, atau `keyTreatments`.
2. Commit dan push ke branch `main`; Cloudflare Pages akan otomatis memperbarui website.

## Cara Deploy ke Cloudflare Pages (Gratis)
1. Buka Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**.
2. Pilih repositori `alurusan/klinik-infinite-dental-care`.
3. Biarkan **Build command** kosong dan **Build output directory** diisi `/` lalu klik **Save and Deploy**.
4. Tambahkan custom domain (`.id` / `.com`) di tab **Custom domains** untuk SSL HTTPS otomatis.