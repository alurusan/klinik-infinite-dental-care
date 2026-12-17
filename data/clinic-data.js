/**
 * Data utama Klinik Infinite Dental Care.
 * Edit file ini setiap bulan untuk memperbarui harga promo, jadwal dokter, atau daftar kasus klinis
 * tanpa perlu mengubah struktur HTML/CSS.
 */
window.CLINIC_DATA = {
  clinic: {
    name: "Klinik Infinite Dental Care",
    shortName: "Infinite Dental Care",
    tagline: "Infinite Smile, Infinite Care",
    foundedYear: 2022,
    whatsappNumber: "6287777766040",
    whatsappDisplay: "0877-7776-6040",
    email: "infinitedentalbdg@gmail.com",
    address: "Gedung Lima, Jl. Sunda 55-61, Bandung",
    landmark: "Sebelah Cafe Kisah Manis (kanan jalan setelah Yamie Yamie Noodle)",
    parkingNote: "Parkiran basement luas untuk mobil dan motor",
    hours: "Senin - Minggu, 09.00 - 20.00 WIB",
    adminHours: "09.00 - 20.00 WIB",
    mapsUrl:
      "https://www.google.com/maps/place/Infinite+Dental+Care/@-6.9191623,107.6150961,17z/data=!3m1!4b1!4m6!3m5!1s0x2e68e733598c3bb9:0x5e35e2b126970bf1!8m2!3d-6.9191676!4d107.617671!16s%2Fg%2F11s4152kdg",
    instagram: "https://www.instagram.com/infinite_dentalcare/",
    instagramHandle: "@infinite_dentalcare",
    tiktok: "https://www.tiktok.com/@infinitedentalcare",
    tiktokHandle: "@infinitedentalcare"
  },

  /**
   * Foto Ruangan Asli Klinik Infinite Dental Care (Gedung Lima, Jl. Sunda 55-61)
   */
  clinicRooms: [
    {
      id: "ruang-perawatan-1",
      tabLabel: "Ruang Perawatan",
      title: "Ruang Perawatan Utama",
      caption: "Dental unit modern lengkap dengan monitor intraoral, scaler air hangat, dan pencahayaan nyaman.",
      image: "assets/clinic/ruang-perawatan-biru.jpg",
      width: 1200,
      height: 900,
      alt: "Ruang perawatan utama Klinik Infinite Dental Care dengan dental unit biru modern dan lantai kayu hangat"
    },
    {
      id: "ruang-tunggu",
      tabLabel: "Ruang Tunggu",
      title: "Resepsionis & Ruang Tunggu",
      caption: "Area tunggu ber-Wi-Fi dengan sofa nyaman, meja resepsionis marmer, dan pembayaran QRIS langsung di tempat.",
      image: "assets/clinic/ruang-tunggu-resepsionis.jpg",
      width: 1200,
      height: 900,
      alt: "Area resepsionis marmer dan sofa ruang tunggu nyaman di Klinik Infinite Dental Care Bandung"
    },
    {
      id: "ruang-ramah-anak",
      tabLabel: "Ramah Anak & Dewasa",
      title: "Ruang Tindakan Ramah Anak",
      caption: "Dilengkapi TV dinding dan sentuhan dekorasi ramah anak agar kunjungan pertama terasa tenang.",
      image: "assets/clinic/ruang-perawatan-anak.jpg",
      width: 1200,
      height: 900,
      alt: "Ruang tindakan ramah anak dan dewasa di Klinik Infinite Dental Care dengan dekorasi ceria dan dental unit modern"
    }
  ],

  bookingTreatments: [
    "Dental Spa (Promo Rp 560.000)",
    "Express White Bleaching (Promo Rp 2.000.000)",
    "Penambalan Estetik (Promo Rp 750.000)",
    "Veneer Gigi",
    "PSA (Perawatan Saluran Akar)",
    "Gigi Tiruan",
    "Scaling Basic (Mulai Rp 550.000)",
    "Penambalan Komposit Gigi Belakang",
    "Pencabutan Gigi / Gigi Bungsu (Odontektomi)",
    "Behel / Clear Aligner",
    "Gingivektomi (Perawatan Gusi)",
    "Pemberian Fluoride Anak & Dewasa",
    "Konsultasi Umum"
  ],

  bookingTimeSlots: [
    "09.00 WIB",
    "10.00 WIB",
    "11.00 WIB",
    "12.00 WIB",
    "13.00 WIB",
    "14.00 WIB",
    "15.00 WIB",
    "16.00 WIB",
    "17.00 WIB",
    "18.00 WIB",
    "19.00 WIB"
  ],

  /**
   * 3 Signature Treatments dengan Harga Promo Aktif
   */
  signaturePromos: [
    {
      id: "dental-spa",
      caseId: "case-spa-1",
      bookingValue: "Dental Spa (Promo Rp 560.000)",
      name: "Dental Spa",
      badge: "Promo Bulanan",
      normalPrice: "Rp 700.000",
      promoPrice: "Rp 560.000",
      savings: "Hemat Rp 140.000",
      duration: "Durasi 30 - 45 menit",
      audience: "Anak dan dewasa",
      summary:
        "8 tahap pembersihan karang gigi menggunakan scaler air hangat yang minim ngilu, ditambah vitamin gigi, massage gusi, dan whitening booster.",
      suitableFor:
        "Pasien dengan karang gigi, gusi mudah berdarah, atau ingin gigi lebih bersih dan cerah.",
      image: "assets/cases/dental-spa-card-ba.jpg",
      imageWidth: 1200,
      imageHeight: 440,
      imageAlt: "Perbandingan sebelum dan sesudah perawatan Dental Spa di Klinik Infinite Dental Care",
      ctaLabel: "Booking Promo Dental Spa",
      previewLabel: "Buka Slider Before-After"
    },
    {
      id: "express-white-bleaching",
      caseId: "case-bleaching-1",
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)",
      name: "Express White Bleaching",
      badge: "Promo Bulanan",
      normalPrice: "Rp 2.500.000",
      promoPrice: "Rp 2.000.000",
      savings: "Hemat Rp 500.000",
      duration: "Durasi 45 - 60 menit",
      audience: "Pemula dan dewasa",
      summary:
        "Pencerahan gigi dengan sinar UV yang membantu mengembalikan warna putih alami tanpa mengikis enamel. Hasil terlihat setelah satu sesi.",
      suitableFor:
        "Gigi menguning akibat kopi, teh, atau makanan dan ingin warna gigi kembali cerah natural.",
      image: "assets/cases/bleaching-card-ba.jpg",
      imageWidth: 1200,
      imageHeight: 440,
      imageAlt: "Perbandingan sebelum dan sesudah Express White Bleaching dengan shade guide",
      ctaLabel: "Booking Promo Bleaching",
      previewLabel: "Lihat Detail Foto"
    },
    {
      id: "penambalan-estetik",
      caseId: "case-estetik-1",
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)",
      name: "Penambalan Estetik",
      badge: "Promo Bulanan",
      normalPrice: "Rp 1.000.000",
      promoPrice: "Rp 750.000",
      savings: "Hemat Rp 250.000",
      duration: "Durasi 30 - 60 menit",
      audience: "Gigi depan berlubang atau patah",
      summary:
        "Restorasi gigi depan menggunakan bahan komposit sewarna gigi asli agar lubang, celah, atau tepi gigi patah kembali menyatu rapi.",
      suitableFor:
        "Gigi depan berlubang, patah sebagian, bercelah, atau penggantian tambalan lama yang berubah warna.",
      image: "assets/cases/estetik-card-ba.jpg",
      imageWidth: 1200,
      imageHeight: 440,
      imageAlt: "Perbandingan sebelum dan sesudah Penambalan Estetik gigi depan patah",
      ctaLabel: "Booking Promo Penambalan Estetik",
      previewLabel: "Lihat Detail Foto"
    }
  ],

  /**
   * Layanan Prioritas Revisi Klien: Veneer, PSA, Gigi Tiruan
   */
  keyTreatments: [
    {
      id: "veneer",
      bookingValue: "Veneer Gigi",
      name: "Veneer Gigi",
      category: "Estetik",
      priceText: "Estimasi menyesuaikan jumlah gigi saat konsultasi",
      description:
        "Perbaikan bentuk, ukuran, celah, dan warna gigi depan agar proporsi senyum tampak lebih rapi dan natural.",
      ctaLabel: "Pilih Jadwal Veneer"
    },
    {
      id: "psa",
      bookingValue: "PSA (Perawatan Saluran Akar)",
      name: "PSA (Perawatan Saluran Akar)",
      category: "Konservasi Gigi",
      priceText: "Estimasi menyesuaikan kondisi akar saat pemeriksaan",
      description:
        "Membersihkan jaringan saraf gigi yang terinfeksi akibat lubang dalam agar gigi asli tetap dipertahankan tanpa dicabut.",
      ctaLabel: "Konsultasi Jadwal PSA"
    },
    {
      id: "gigi-tiruan",
      bookingValue: "Gigi Tiruan",
      name: "Gigi Tiruan",
      category: "Rehabilitasi",
      priceText: "Pilihan bahan dan estimasi disesuaikan saat konsultasi",
      description:
        "Menggantikan satu atau beberapa gigi yang hilang untuk mengembalikan kenyamanan mengunyah, bicara, dan tampilan senyum.",
      ctaLabel: "Konsultasi Gigi Tiruan"
    }
  ],

  /**
   * Katalog Layanan Lengkap (di panel lipat agar halaman tetap minimalis)
   */
  allTreatments: [
    { name: "Scaling Basic (Anak & Dewasa)", category: "Pembersihan", price: "Mulai Rp 550.000", bookingValue: "Scaling Basic (Mulai Rp 550.000)" },
    { name: "Penambalan Komposit Gigi Belakang", category: "Konservasi", price: "Rp 350.000 - Rp 550.000", bookingValue: "Penambalan Komposit Gigi Belakang" },
    { name: "Pemberian Fluoride (Anak & Dewasa)", category: "Vitamin Gigi", price: "Mulai Rp 250.000", bookingValue: "Pemberian Fluoride Anak & Dewasa" },
    { name: "Pencabutan Gigi (Anak & Dewasa)", category: "Bedah Minor", price: "Rp 250.000 - Rp 550.000", bookingValue: "Pencabutan Gigi / Gigi Bungsu (Odontektomi)" },
    { name: "Pencabutan Gigi Bungsu (Odontektomi)", category: "Bedah Minor", price: "Rp 2.500.000 - Rp 4.000.000", bookingValue: "Pencabutan Gigi / Gigi Bungsu (Odontektomi)" },
    { name: "Gingivektomi (Perawatan & Perapian Gusi)", category: "Periodonti", price: "Mulai Rp 350.000", bookingValue: "Gingivektomi (Perawatan Gusi)" },
    { name: "Behel (Kawat Gigi)", category: "Ortodonti", price: "Rp 8.000.000 - Rp 18.000.000", bookingValue: "Behel / Clear Aligner" },
    { name: "Clear Aligner (Behel Lepasan)", category: "Ortodonti", price: "Mulai Rp 16.000.000", bookingValue: "Behel / Clear Aligner" }
  ],

  /**
   * 32 Kasus Klinis Asli (seluruh foto unik dari Drive klien)
   */
  cases: [
    {
      id: "case-spa-1",
      category: "dental-spa",
      categoryLabel: "Dental Spa & Scaling",
      title: "Dental Spa 8 Tahap",
      note: "Pembersihan karang gigi menyeluruh menggunakan scaler air hangat, vitamin gigi, dan whitening booster. Geser slider di atas untuk melihat perbandingan.",
      image: "assets/cases/dental-spa-main-ba.jpg",
      beforeImage: "assets/cases/hero-dental-spa-before.jpg",
      afterImage: "assets/cases/hero-dental-spa-after.jpg",
      interactiveSlider: true,
      width: 800,
      height: 1048,
      bookingValue: "Dental Spa (Promo Rp 560.000)"
    },
    {
      id: "case-estetik-1",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Restorasi Gigi Depan Patah",
      note: "Mengembalikan bentuk dan warna gigi depan yang patah agar menyatu natural.",
      image: "assets/cases/estetik-patah-depan.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-bleaching-1",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Bleaching dengan Shade Guide",
      note: "Perbandingan kecerahan gigi sebelum dan sesudah 1 sesi sinar UV.",
      image: "assets/cases/bleaching-shade-1.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-estetik-2",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Penutupan Celah Gigi Depan",
      note: "Menutup celah antar gigi depan dengan kontur simetris tanpa behel.",
      image: "assets/cases/estetik-celah-gigi.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Veneer Gigi"
    },
    {
      id: "case-estetik-3",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Penambalan Karies Gigi Depan",
      note: "Pembersihan karies di beberapa gigi depan dan penambalan sewarna gigi asli.",
      image: "assets/cases/estetik-karies-depan.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-bleaching-2",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Pencerahan Gigi Kuning Natural",
      note: "Mengurangi noda kopi dan teh tanpa mengikis permukaan enamel.",
      image: "assets/cases/bleaching-shade-2.jpg",
      width: 720,
      height: 946,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-estetik-4",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Perbaikan Gigi Seri Patah",
      note: "Penyesuaian warna dan bentuk tepi gigi seri depan.",
      image: "assets/cases/estetik-gigi-seri.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-spa-2",
      category: "dental-spa",
      categoryLabel: "Dental Spa & Scaling",
      title: "Deteksi Plak & Pembersihan Dental Spa",
      note: "Pewarnaan plak untuk memastikan seluruh permukaan gigi bersih optimal.",
      image: "assets/cases/dental-spa-plak-ba.jpg",
      width: 800,
      height: 1048,
      bookingValue: "Dental Spa (Promo Rp 560.000)"
    },
    {
      id: "case-behel-1",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Gingivektomi & Perapian Garis Gusi",
      note: "Membentuk garis gusi lebih proporsional pada pasien ortodonti.",
      image: "assets/cases/gusi-gingivektomi.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Gingivektomi (Perawatan Gusi)"
    },
    {
      id: "case-estetik-5",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Penggantian Tambalan Lama",
      note: "Mengganti tambalan lama yang gelap menjadi tambalan estetik bersih.",
      image: "assets/cases/estetik-ganti-tambalan.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-bleaching-3",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Bleaching Rahang Atas & Bawah",
      note: "Hasil warna gigi lebih terang merata dalam durasi 45-60 menit.",
      image: "assets/cases/bleaching-shade-3.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-behel-2",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Behel Estetik Ceramic",
      note: "Pilihan bracket warna transparan yang lebih samar saat tersenyum.",
      image: "assets/cases/behel-estetik-ceramic.jpg",
      width: 800,
      height: 530,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-estetik-6",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Restorasi Lubang Besar Gigi Depan",
      note: "Perbaikan struktur gigi depan yang berlubang besar dengan komposit estetik.",
      image: "assets/cases/estetik-restorasi-depan.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-estetik-7",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Penambalan Karies Multi-Gigi",
      note: "Pembersihan dan penambalan estetik pada beberapa gigi sekaligus.",
      image: "assets/cases/estetik-multi-karies.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-estetik-8",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Perapian Tepi Gigi Depan",
      note: "Membentuk ulang tepi gigi yang tidak rata agar terlihat harmonis.",
      image: "assets/cases/estetik-tepi-gigi.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-estetik-9",
      category: "estetik",
      categoryLabel: "Penambalan Estetik & Veneer",
      title: "Penambalan Estetik Gigi Samping",
      note: "Tambalan sewarna gigi asli pada area gigi taring dan premolar.",
      image: "assets/cases/estetik-gigi-samping.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Penambalan Estetik (Promo Rp 750.000)"
    },
    {
      id: "case-spa-3",
      category: "dental-spa",
      categoryLabel: "Dental Spa & Scaling",
      title: "Scaling Karang Gigi Bagian Dalam",
      note: "Pembersihan karang gigi menumpuk pada sisi dalam gigi bawah.",
      image: "assets/cases/scaling-karang-gigi.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Scaling Basic (Mulai Rp 550.000)"
    },
    {
      id: "case-bleaching-4",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Bleaching Noda Kopi & Teh",
      note: "Pencerahan gigi merata dengan hasil natural setelah satu sesi.",
      image: "assets/cases/bleaching-hasil-1.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-bleaching-5",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Pencerahan Warna Enamel Alami",
      note: "Perubahan tingkat kecerahan gigi setelah satu kunjungan.",
      image: "assets/cases/bleaching-hasil-2.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-bleaching-6",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Bleaching Gigi Atas & Bawah",
      note: "Mengurangi kekuningan enamel agar senyum tampak lebih segar.",
      image: "assets/cases/bleaching-hasil-3.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-bleaching-7",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Pencerahan Gigi Satu Sesi UV",
      note: "Warna gigi naik lebih cerah dengan prosedur yang nyaman.",
      image: "assets/cases/bleaching-hasil-4.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-bleaching-8",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Bleaching Noda Makanan Menahun",
      note: "Perawatan pencerahan gigi pada noda makanan bertahun-tahun.",
      image: "assets/cases/bleaching-hasil-5.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-bleaching-9",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Bleaching Cerah Merata",
      note: "Hasil akhir cerah bersih pada rahang atas dan bawah.",
      image: "assets/cases/bleaching-hasil-6.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-bleaching-10",
      category: "bleaching",
      categoryLabel: "Express White Bleaching",
      title: "Tahap Pelindung Gusi UV Bleaching",
      note: "Aplikasi pelindung gusi (gingival barrier) untuk keamanan jaringan lunak selama sesi bleaching.",
      image: "assets/cases/bleaching-proses-uv.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Express White Bleaching (Promo Rp 2.000.000)"
    },
    {
      id: "case-behel-3",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Pemasangan Behel Atas & Bawah",
      note: "Dokumentasi sebelum dan sesudah pemasangan kawat gigi.",
      image: "assets/cases/behel-before-after.jpg",
      width: 800,
      height: 1422,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-4",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Perawatan Behel Metal",
      note: "Pemasangan bracket rapi untuk koreksi susunan gigi.",
      image: "assets/cases/behel-metal-1.jpg",
      width: 800,
      height: 699,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-5",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Kontrol Rutin Ortodonti",
      note: "Pemantauan pergerakan gigi secara berkala oleh dokter gigi.",
      image: "assets/cases/behel-metal-2.jpg",
      width: 800,
      height: 600,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-6",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Behel Konvensional",
      note: "Tersedia pilihan warna karet saat kontrol rutin.",
      image: "assets/cases/behel-karet-warna.jpg",
      width: 800,
      height: 600,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-7",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Penyelarasan Lengkung Gigi",
      note: "Koreksi susunan gigi berjejal pada rahang atas dan bawah.",
      image: "assets/cases/behel-lengkung-gigi.jpg",
      width: 800,
      height: 600,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-8",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Behel dengan Power Chain",
      note: "Tahap penutupan celah antar gigi selama perawatan ortodonti.",
      image: "assets/cases/behel-power-chain.jpg",
      width: 800,
      height: 600,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-9",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Perawatan Ortodonti Penuh",
      note: "Pemasangan bracket menyeluruh untuk kestabilan gigitan.",
      image: "assets/cases/behel-rahang-penuh.jpg",
      width: 800,
      height: 524,
      bookingValue: "Behel / Clear Aligner"
    },
    {
      id: "case-behel-10",
      category: "behel-gusi",
      categoryLabel: "Behel & Perawatan Gusi",
      title: "Perawatan Behel Dewasa",
      note: "Merapikan susunan gigi dewasa dengan kontrol terjadwal.",
      image: "assets/cases/behel-dewasa.jpg",
      width: 800,
      height: 600,
      bookingValue: "Behel / Clear Aligner"
    }
  ],

  doctors: [
    {
      name: "drg. Ida Ayu Mita Kusuma Wardani",
      initials: "IM",
      focus: "Estetik & Perawatan Saluran Akar (PSA)",
      group: "estetik",
      schedule: "Selasa 09.00 - 13.00 · Rabu 17.00 - 20.00 · Kamis 09.00 - 13.00"
    },
    {
      name: "drg. Kireina Nursyifa",
      initials: "KN",
      focus: "Estetik",
      group: "estetik",
      schedule: "Minggu 13.00 - 17.00 · Senin 09.00 - 13.00"
    },
    {
      name: "drg. Dayu Puspasari",
      initials: "DP",
      focus: "Estetik",
      group: "estetik",
      schedule: "Jadwal fleksibel · Konfirmasi via WhatsApp"
    },
    {
      name: "drg. Sunti Utami",
      initials: "SU",
      focus: "Dokter Gigi Umum",
      group: "umum",
      schedule: "Jadwal fleksibel · Konfirmasi via WhatsApp"
    },
    {
      name: "drg. Erwin Satrya Firdaus",
      initials: "EF",
      focus: "Dokter Gigi Umum",
      group: "umum",
      schedule: "Jadwal fleksibel · Konfirmasi via WhatsApp"
    },
    {
      name: "drg. Sylvia",
      initials: "SY",
      focus: "Dokter Gigi",
      group: "umum",
      schedule: "Jadwal fleksibel · Konfirmasi via WhatsApp"
    }
  ],

  /**
   * Fasilitas dan kenyamanan klinik
   */
  facilities: [
    {
      title: "Scaler Air Hangat Minim Ngilu",
      detail: "Pembersihan karang gigi menggunakan air hangat agar terasa jauh lebih nyaman dan minim ngilu."
    },
    {
      title: "UV Bleaching, Digital X-Ray & Intraoral Camera",
      detail: "Didukung lampu UV untuk pencerahan gigi, Digital X-Ray, serta kamera intraoral agar pasien melihat kondisi gigi secara jelas."
    },
    {
      title: "Ruang Tunggu Nyaman & Ramah Akses",
      detail: "Sofa ruang tunggu ber-Wi-Fi, mushola, toilet bersih, serta akses kursi roda."
    },
    {
      title: "Parkiran Basement Luas",
      detail: "Area parkir basement untuk mobil dan motor langsung di Gedung Lima, Jl. Sunda 55-61."
    }
  ],

  /**
   * FAQ Asli dari Form Klinik
   */
  faqs: [
    {
      q: "Apakah bisa konsultasi dulu sebelum tindakan?",
      a: "Bisa. Kami menyarankan konsultasi terlebih dahulu agar dokter dapat memeriksa kondisi gigi dan menyesuaikan tindakan dengan kebutuhan kamu."
    },
    {
      q: "Apakah anak-anak bisa perawatan di sini?",
      a: "Bisa. Dokter gigi kami terbiasa menangani pasien anak dengan pendekatan yang sabar dan ramah, didukung ruang tindakan dengan TV dan dekorasi ramah anak."
    },
    {
      q: "Apakah perawatan di Infinite Dental Care sakit?",
      a: "Setiap tindakan dilakukan dengan teknik minimal invasif, anestesi lokal bila diperlukan, serta scaler air hangat untuk pembersihan karang gigi agar tetap nyaman."
    },
    {
      q: "Apakah Infinite Dental Care menerima BPJS?",
      a: "Saat ini belum menerima BPJS. Namun kami menerima asuransi AdMedika, BRI Life, dan Medilink, serta menyediakan paket promo bulanan dan cicilan ringan."
    },
    {
      q: "Berapa lama proses bleaching?",
      a: "Sekitar 45 sampai 60 menit, dan hasil perubahan warna gigi langsung terlihat setelah satu sesi."
    },
    {
      q: "Apa bedanya scaling biasa dan dental spa?",
      a: "Dental Spa lebih menyeluruh karena terdiri dari 8 tahap perawatan, termasuk pembersihan karang gigi dengan scaler air hangat, vitamin gigi, massage gusi, dan whitening booster."
    }
  ]
};
