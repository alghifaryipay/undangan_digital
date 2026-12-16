// ============================================================
// PENGATURAN UNDANGAN DIGITAL (FULL CUSTOM EDITORIAL)
// Cukup edit file ini untuk mengubah tema, foto, musik, video, dan semua teks!
// ============================================================

window.INVITATION_CONFIG = {
  // 1. TEMA & WARNA
  // Pilihan preset: "warm-taupe" (ala Asmara Digital) | "ivory-sage" | "royal-maroon" | "midnight-gold" | "dusty-rose" | "custom"
  themePreset: "warm-taupe",
  customColors: {
    bg: "#ffffff",
    bgAlt: "#d8cec4",
    surface: "#f7f3ee",
    cardMuted: "#e3e4e6",
    text: "#222222",
    muted: "#7a7267",
    accent: "#9c8f7f",
    accentDark: "#7e7265",
    coverFade: "#d3c4b3",
    border: "#e2dad0",
  },

  // 2. EFEK & BAGIAN YANG DITAMPILKAN
  enableParticles: true, // Efek kelopak/bintang jatuh halus
  sections: {
    intro: true,
    couple: true,
    events: true,
    gallery: true,
    video: true,
    gift: true,
    rsvp: true,
    closing: true,
  },

  // 3. MUSIK LATAR
  // Taruh file MP3 bernama `ordinary.mp3` ke dalam folder `assets/`
  // (Jika file belum ada, sistem otomatis memutar melodi instrumental bawaan)
  music: {
    enabled: true,
    title: "Ordinary - Alex Warren",
    src: "assets/ordinary.mp3",
    autoPlayOnOpen: true,
  },

  // 4. FOTO-FOTO PENGANTIN (ganti dengan foto .jpg/.png di folder assets/)
  photos: {
    cover: "assets/couple-sunset.jpg",
    heroSlides: ["assets/couple-sunset.jpg", "assets/bride.jpg", "assets/groom.jpg"],
    groom: "assets/groom.jpg",
    bride: "assets/bride.jpg",
    closing: "assets/couple-sunset.jpg",
  },

  // 5. DATA MEMPELAI
  groomShort: "Raka",
  brideShort: "Nadia",

  groomFull: "Raka Pratama, S.T.",
  groomParents: "Putra pertama dari Bapak Hendra Wijaya & Ibu Sari Dewi",
  groomIg: "@rakapratama",
  groomIgUrl: "https://instagram.com/",

  brideFull: "Nadia Kusuma, S.Ds.",
  brideParents: "Putri kedua dari Bapak Budi Santoso & Ibu Ratna Sari",
  brideIg: "@nadiakusuma",
  brideIgUrl: "https://instagram.com/",

  // 6. TEKS SAMPUL, PEMBUKA, & PENUTUP (FULL CUSTOM)
  labels: {
    coverEyebrow: "The Wedding Of",
    guestPrefix: "Kepada Yth :",
    openButton: "Buka Undangan",
    countdownLabel: "Menuju Hari Bahagia :",
    introGreeting: "Assalamu’alaikum Warahmatullahi Wabarakatuh",
    introText:
      "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.",
    galleryQuote:
      "“Loved you yesterday, love you still, always have, always will.”",
    giftIntro:
      "Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Jika ingin mengirimkan tanda kasih, dapat melalui:",
    closingTitle: "Terimakasih",
    closingSubtitle: "Kami Yang Berbahagia",
    closingFamily: "Kedua Mempelai & Keluarga Besar",
    brandCredit: "Undangan Digital Eksklusif",
  },

  // 7. TANGGAL & WAKTU ACARA
  eventDateISO: "2027-06-20T09:00:00+07:00",
  eventDayName: "Minggu",
  eventDayNumber: "20",
  eventMonthYear: "Juni 2027",

  akad: {
    titlePrefix: "AKAD",
    titleScript: "Nikah",
    time: "08:00 WIB - Selesai",
    venue: "Masjid Agung Al-Azhar",
    address: "Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan",
    mapUrl: "https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta",
  },

  resepsi: {
    titlePrefix: "Resepsi",
    titleScript: "Nikah",
    time: "11:00 WIB - Selesai",
    venue: "Gedung Sasana Kriya",
    address: "Jl. Taman Mini Indonesia Indah, Jakarta Timur",
    mapUrl: "https://maps.google.com/?q=Sasana+Kriya+TMII+Jakarta",
  },

  // 8. GALERI FOTO & VIDEO
  gallery: [
    { src: "assets/couple-sunset.jpg", caption: "Senja di Jembatan — Momen Prewedding" },
    { src: "assets/groom.jpg", caption: "Mempelai Pria — Raka Pratama" },
    { src: "assets/bride.jpg", caption: "Mempelai Wanita — Nadia Kusuma" },
    { src: "assets/couple-sunset.jpg", caption: "Menuju Hari Bahagia" },
  ],
  // Contoh format embed YouTube: "https://www.youtube.com/embed/VIDEO_ID"
  youtubeEmbedUrl: "",

  // 9. AMPLOP DIGITAL & KADO FISIK
  gifts: [
    {
      type: "bank",
      bank: "Mandiri",
      accountNumber: "1234567890",
      accountName: "Nadia Kusuma",
    },
    {
      type: "bank",
      bank: "BCA",
      accountNumber: "0987654321",
      accountName: "Raka Pratama",
    },
    {
      type: "address",
      title: "Kirim Kado Fisik",
      address: "Jl. Kemang Raya No. 12, Jakarta Selatan 12730",
      recipient: "A.n Raka & Nadia (0812-3456-7890)",
    },
  ],

  // 10. RSVP & WHATSAPP
  whatsappNumber: "6281234567890",
  sendRsvpToWhatsApp: true, // true = buka WhatsApp saat kirim, false = simpan di halaman saja
  initialWishes: [
    {
      name: "Dimas & Tari",
      status: "Hadir",
      message: "Selamat menempuh hidup baru Raka & Nadia! Semoga sakinah mawaddah warahmah.",
      time: "Baru saja",
    },
    {
      name: "Keluarga Besar Studio",
      status: "Hadir",
      message: "Lancar sampai hari H ya! Turut berbahagia untuk kalian berdua.",
      time: "2 hari lalu",
    },
    {
      name: "Rizky Pratama",
      status: "Masih Ragu",
      message: "Semoga dilancarkan segala persiapannya, insyaAllah diusahakan hadir!",
      time: "1 minggu lalu",
    },
  ],

  // 11. SOSIAL MEDIA FOOTER
  footerWhatsappUrl: "https://wa.me/6281234567890",
  footerInstagramUrl: "https://instagram.com/",
};
