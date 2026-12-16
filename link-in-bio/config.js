// ============================================================
// PENGATURAN LINK-IN-BIO & MINI KATALOG
// Cukup edit bagian di bawah ini untuk mengganti profil, link, dan produk!
// ============================================================

window.BIO_CONFIG = {
  // Pilihan tema: "cream" | "dark" | "matcha"
  theme: "cream",

  // Profil
  name: "Kopi Senja Roastery",
  handle: "@kopisenja.id",
  verified: true,
  initials: "KS",
  // Opsional: isi URL foto profil, atau biarkan kosong "" untuk memakai inisial
  avatarUrl: "",
  bio: "Specialty coffee roaster & cold brew rumahan. Pengiriman setiap hari dari Jakarta Selatan.",

  // Nomor WhatsApp untuk tombol order (awalan 62)
  whatsappNumber: "6281234567890",

  // Tautan Sosial Media
  socials: [
    { label: "Instagram", url: "https://instagram.com" },
    { label: "TikTok", url: "https://tiktok.com" },
    { label: "WhatsApp", url: "https://wa.me/6281234567890" },
  ],

  // Daftar Link Utama
  links: [
    {
      title: "Pesan via Shopee",
      subtitle: "Gratis ongkir & voucher toko",
      url: "https://shopee.co.id",
      highlight: true,
    },
    {
      title: "Pesan via Tokopedia",
      subtitle: "Official Store Jakarta",
      url: "https://tokopedia.com",
      highlight: false,
    },
    {
      title: "Lokasi Kedai (Google Maps)",
      subtitle: "Buka setiap hari 08.00 – 22.00",
      url: "https://maps.google.com",
      highlight: false,
    },
  ],

  // Mini Katalog Produk (tombol otomatis mengarah ke WhatsApp)
  products: [
    {
      name: "House Blend Arabika 250g",
      price: "Rp75.000",
      badge: "Best Seller",
      desc: "Notes cokelat hitam, karamel, dan sedikit buah beri. Cocok untuk V60 & espresso.",
    },
    {
      name: "Cold Brew Botol 500ml",
      price: "Rp45.000",
      badge: "Fresh Daily",
      desc: "Diseduh dingin 18 jam, rasa halus tanpa asam berlebih.",
    },
    {
      name: "Paket Starter Drip Bag (10 pcs)",
      price: "Rp85.000",
      badge: "Hemat",
      desc: "Tinggal seduh air panas, praktis untuk dibawa kerja atau traveling.",
    },
  ],

  footerText: "© 2026 Kopi Senja Roastery",
};
