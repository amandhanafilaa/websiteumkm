"use strict";

console.log("P09 JavaScript aktif");

const produkUmkm = [
  {
    nama: "Kemeja Wanita",
    kategori: "Kemeja",
    harga: 62000,
    stok: 12,
    unggulan: "Terlaris",
  },
  {
    nama: "Kemeja Laki-laki",
    kategori: "Kemeja",
    harga: 50000,
    stok: 4,
    unggulan: "Bahan adem",
  },
  {
    nama: "Kaos Polos",
    kategori: "Kaos",
    harga: 50000,
    stok: 0,
    unggulan: "Hemat",
  },
  {
    nama: "Pakaian Wanita Lokal",
    kategori: "Pakaian Lokal",
    harga: 85000,
    stok: 9,
    unggulan: "Produk lokal",
  },
  {
    nama: "Hoodie Lokal",
    kategori: "Hoodie",
    harga: 85000,
    stok: 3,
    unggulan: "Hangat",
  },
];

console.table(produkUmkm);

const formatRupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

console.log(formatRupiah.format(produkUmkm[0].harga));

function statusStok(stok) {
  if (stok === 0) {
    return { label: "Habis", className: "empty" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

function labelKategori(kategori) {
  switch (kategori) {
    case "Kemeja":
      return "Kemeja nyaman untuk harian dan kantor";
    case "Kaos":
      return "Kaos polos basic";
    case "Hoodie":
      return "Hoodie hangat produk lokal";
    default:
      return "Produk Zeze Collection";
  }
}

function renderProduk() {
  const grid = document.querySelector("#produk-dinamis");
  const ringkasan = document.querySelector("#produk-ringkasan");

  if (!grid || !ringkasan) {
    return;
  }

  let jumlahTersedia = 0;
  let markup = "";

  for (const produk of produkUmkm) {
    const status = statusStok(produk.stok);
    const kategori = labelKategori(produk.kategori);
    const labelAksi = produk.stok > 0 ? "Siap dipesan" : "Hubungi admin";

    if (produk.stok > 0) {
      jumlahTersedia = jumlahTersedia + 1;
    }

    markup =
      markup +
      `
      <article class="js-product-card">
        <h3>${produk.nama}</h3>
        <p>${kategori}</p>
         <p><strong>Unggulan:</strong> ${produk.unggulan}</p>
        <p class="price">${formatRupiah.format(produk.harga)}</p>
        <span class="stock-badge ${status.className}">${status.label}</span>
        <p>${labelAksi}</p>

       
        <p class="price">${formatRupiah.format(produk.harga)}</p>
      </article>
    `;
  }

  grid.innerHTML = markup;
  ringkasan.textContent = `${jumlahTersedia} produk tersedia dari ${produkUmkm.length} data.`;
}

document.addEventListener("DOMContentLoaded", renderProduk);
