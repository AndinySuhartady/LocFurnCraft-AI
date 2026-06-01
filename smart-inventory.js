/**
 * ============================================================
 * File        : smart-inventory.js
 * Tanggal     : Juni 2026
 * Modul       : Smart Inventory Dashboard
 * Proyek      : LocFurnCraft AI
 * Mata Kuliah : Kecerdasan Buatan (AI For Real Impact 2026)
 * Universitas : Universitas Diponegoro
 *
 * Deskripsi:
 * Modul ini digunakan untuk mengelola inventaris bahan baku
 * UMKM mebel. Sistem melakukan penyimpanan data bahan baku,
 * pembaruan stok, validasi input, serta klasifikasi status
 * stok menjadi Aman, Menipis, atau Kritis berdasarkan batas
 * aman yang ditentukan pengguna.
 *
 * Tugas:
 * - Menyimpan data bahan baku ke Wix CMS
 * - Memperbarui jumlah stok
 * - Menghitung status stok otomatis
 * - Menampilkan notifikasi hasil penyimpanan
 *
 * Teknologi:
 * - Velo by Wix
 * - Wix CMS
 * - JavaScript
 * ============================================================
 */


// Velo API Reference: https://www.wix.com/velo/reference/api-overview/introduction
import wixData from 'wix-data';

$w.onReady(function () {
  $w("#textAlert").hide();

  $w("#btnSimpanBahan").onClick(async () => {
    const nama = $w("#inputNamaBahan").value;
    const jumlah = Number($w("#inputJumlah").value);
    const satuan = $w("#dropdownSatuan").value;
    const kategori = $w("#dropdownKategori").value;
    const batasAman = Number($w("#inputBatasAman").value);

    if (!nama || !jumlah || !satuan || !kategori || !batasAman) {
      $w("#textAlert").text = "Semua field harus diisi.";
      $w("#textAlert").show();
      return;
    }

    const status =
      jumlah <= batasAman ? "Kritis" :
      jumlah <= batasAman * 1.5 ? "Menipis" :
      "Aman";

    const item = {
      namaBahan: nama,
      jumlah,
      satuan,
      kategori,
      batasAman,
      status
    };

    try {
      await wixData.save("SmartInventory", item);
      $w("#textAlert").text = `✅ Data ${nama} berhasil disimpan. Status: ${status}`;
      $w("#textAlert").show();
    } catch (err) {
      $w("#textAlert").text = "Gagal menyimpan data.";
      $w("#textAlert").show();
      console.log(err);
    }
  });

  $w("#btnUpdateStok").onClick(async () => {
    const nama = $w("#inputNamaBahan").value;
    const jumlah = Number($w("#inputJumlah").value);
    const satuan = $w("#dropdownSatuan").value;
    const kategori = $w("#dropdownKategori").value;
    const batasAman = Number($w("#inputBatasAman").value);

    if (!nama || !jumlah || !satuan || !kategori || !batasAman) {
      $w("#textAlert").text = "Semua field harus diisi.";
      $w("#textAlert").show();
      return;
    }

    const status =
      jumlah <= batasAman ? "Kritis" :
      jumlah <= batasAman * 1.5 ? "Menipis" :
      "Aman";

    const item = {
      namaBahan: nama,
      jumlah,
      satuan,
      kategori,
      batasAman,
      status
    };

    try {
      await wixData.save("SmartInventory", item);
      $w("#textAlert").text = `🔄 Stok ${nama} berhasil diupdate. Status: ${status}`;
      $w("#textAlert").show();
    } catch (err) {
      $w("#textAlert").text = "Gagal update stok.";
      $w("#textAlert").show();
      console.log(err);
    }
  });
});
