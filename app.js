const menuForm = document.getElementById("menuForm");
const menuList = document.getElementById("menuList");

menuForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  let harga = document.getElementById("harga").value.replace(/\D/g, ""); // Hapus selain angka
  harga = parseInt(harga); // Ubah jadi angka
  const deskripsi = document.getElementById("deskripsi").value;
  const foto = document.getElementById("foto").value;

  // Validasi input nama dan harga
  if (!nama || !harga) {
    alert("Nama & Harga wajib diisi!");
    return;
  }

  // Pembulatan harga ke kelipatan 1000
  harga = Math.round(harga / 1000) * 1000;

  // Validasi harga harus kelipatan 1000
  if (harga % 1000 !== 0) {
    alert("Harga harus kelipatan 1.000!");
    return;
  }

  // Membuat card menu
  const card = document.createElement("div");
  card.className =
    "bg-white rounded-2xl shadow-lg p-4 border border-purple-200 hover:scale-[1.02] transition";

  // Format harga dalam Rupiah dengan separator ribuan
  card.innerHTML = `
    <img src="${foto}" class="w-full h-40 object-cover rounded-lg mb-3">
    <h3 class="text-lg font-bold text-purple-700">${nama}</h3>
    <p class="text-gray-600 text-sm mb-1">Rp. ${harga.toLocaleString("id-ID")}</p> <!-- Format dengan titik untuk Rupiah -->
    <p class="text-gray-500 text-sm mb-3">${deskripsi}</p>
    <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
      Hapus
    </button>
  `;

  // Hapus menu
  card.querySelector("button").addEventListener("click", function () {
    card.remove();
  });

  menuList.appendChild(card);

  menuForm.reset();
});
