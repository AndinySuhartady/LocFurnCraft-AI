/**
 * ============================================================
 * File        : promo-generator.js
 * Tanggal     : Juni 2026
 * Modul       : PromoCraft Generator
 * Proyek      : LocFurnCraft AI
 * Mata Kuliah : Kecerdasan Buatan (AI For Real Impact 2026)
 * Universitas : Universitas Diponegoro
 *
 * Deskripsi:
 * Modul ini digunakan untuk membantu UMKM mebel membuat
 * caption promosi secara otomatis berdasarkan informasi
 * produk, platform pemasaran, dan gaya bahasa yang dipilih.
 *
 * Tugas:
 * - Mengelola pilihan platform promosi
 * - Mengelola pilihan gaya bahasa
 * - Menghasilkan caption promosi otomatis
 * - Menampilkan hasil caption kepada pengguna
 *
 * Teknologi:
 * - Velo by Wix
 * - JavaScript
 *
 * Catatan:
 * Versi prototype menggunakan template caption berbasis
 * aturan (rule-based). Pada pengembangan berikutnya dapat
 * diintegrasikan dengan Large Language Model (LLM) untuk
 * menghasilkan caption yang lebih dinamis.
 * ============================================================
 */


// Velo API Reference: https://www.wix.com/velo/reference/api-overview/introduction

$w.onReady(function () {
  $w("#dropdownPlatform").options = [
    { label: "Instagram", value: "Instagram" },
    { label: "TikTok", value: "TikTok" },
    { label: "Facebook", value: "Facebook" },
    { label: "WhatsApp", value: "WhatsApp" }
  ];

  $w("#dropdownGaya").options = [
    { label: "Formal", value: "Formal" },
    { label: "Santai", value: "Santai" },
    { label: "Persuasif", value: "Persuasif" },
    { label: "Premium", value: "Premium" }
  ];

  $w("#btnGenerateCaption").onClick(() => {
    const namaProduk = $w("#inputNamaProduk").value;
    const deskripsi = $w("#inputDeskripsi").value;
    const platform = $w("#dropdownPlatform").value;
    const gaya = $w("#dropdownGaya").value;

    if (!namaProduk || !deskripsi || !platform || !gaya) {
      $w("#textCaptionOutput").text = "Semua field harus diisi.";
      return;
    }

    let caption = "";

    if (gaya === "Formal") {
      caption = `✨ ${namaProduk} hadir untuk mendukung kebutuhan Anda. ${deskripsi} Tersedia di ${platform}.`;
    } else if (gaya === "Santai") {
      caption = `Lagi cari ${namaProduk}? ${deskripsi} Cocok banget buat kamu di ${platform}!`;
    } else if (gaya === "Persuasif") {
      caption = `Yuk, coba ${namaProduk} sekarang! ${deskripsi} Jangan lewatkan penawaran terbaik di ${platform}.`;
    } else if (gaya === "Premium") {
      caption = `Discover ${namaProduk} — ${deskripsi} Pilihan elegan dan eksklusif untuk Anda di ${platform}.`;
    }

    $w("#textCaptionOutput").text = caption;
  });
});