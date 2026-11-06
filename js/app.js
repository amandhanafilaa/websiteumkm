const produkUmkm = [
  {
    nama: "Kemeja Wanita",
    kategori: "Kemeja",
    harga: 62000,
    stok: 12,
    unggulan: true,
  },
  {
    nama: "Kemeja Laki-laki",
    kategori: "Kemeja",
    harga: 50000,
    stok: 4,
    unggulan: false,
  },
  {
    nama: "Kaos Polos",
    kategori: "Kaos",
    harga: 50000,
    stok: 0,
    unggulan: false,
  },
  {
    nama: "Pakaian Wanita Lokal",
    kategori: "Pakaian Lokal",
    harga: 85000,
    stok: 9,
    unggulan: true,
  },
  {
    nama: "Hoodie Lokal",
    kategori: "Hoodie",
    harga: 85000,
    stok: 3,
    unggulan: true,
  },
];

console.table(produkUmkm);

function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

console.log(formatRupiah(85000));

function statusStok(stok) {
  if (stok === 0) {
    return { label: "Habis", className: "empty" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

console.log(statusStok(0));
console.log(statusStok(3));
console.log(statusStok(12));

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

function buatKartuProduk(produk) {
  const status = statusStok(produk.stok);

  return `
    <article class="js-product-card">
      <h3>${produk.nama}</h3>
      <p class="category-note">${produk.kategori}</p>
      <p class="price">${formatRupiah(produk.harga)}</p>
      <span class="stock-badge ${status.className}">${status.label}</span>
    </article>
  `;
}

// Menghitung harga setelah diskon
function hitungHargaPromo(produk) {
  if (!produk.diskonPersen) {
    return produk.harga;
  }

  return produk.harga - (produk.harga * produk.diskonPersen / 100);
}

// Menghitung jumlah produk berdasarkan kategori
function hitungRingkasanKategori() {
  const jumlahKategori = {};

  produkUmkm.forEach((produk) => {
    const kategori = produk.kategori;

    if (jumlahKategori[kategori]) {
      jumlahKategori[kategori]++;
    } else {
      jumlahKategori[kategori] = 1;
    }
  });

  return Object.entries(jumlahKategori)
    .map(([kategori, jumlah]) => `${kategori}: ${jumlah} produk`)
    .join(", ");
}

// console.log(buatKartuProduk(produkUmkm[0]));
// console.log(buatKartuProduk(produkUmkm[1]));
// console.log(buatKartuProduk(produkUmkm[3]));
// console.log(buatKartuProduk(produkUmkm[4]));

function renderProduk() {
  const grid = document.querySelector("#produk-dinamis");
  const ringkasan = document.querySelector("#produk-ringkasan");
  const unggulan = document.querySelector("#produk-unggulan");
  const kategoriRingkasan = document.querySelector("#ringkasan-kategori");
  

  if (!grid || !ringkasan || !unggulan) {
    console.warn("Target render produk belum lengkap.");
    return;
  }

  if (kategoriRingkasan) {
    kategoriRingkasan.textContent = `Ringkasan kategori: ${hitungRingkasanKategori()}`;
  }

// Debugging setiap produk
produkUmkm.forEach((produk) => {
  console.log("Debug produk:", produk.nama, "stok:", produk.stok);
});

// Menampilkan data produk dalam bentuk tabel
console.table(produkUmkm);

 // array metod
 const produkTersedia = produkUmkm.filter((produk) => produk.stok > 0);
 const produkUnggulan = produkUmkm.find((produk) => produk.unggulan === true);
 const markupProduk = produkTersedia.map(buatKartuProduk).join("");
 const ringkasanKategori = hitungRingkasanKategori();
 
 console.log("Ringkasan kategori:", ringkasanKategori);
 console.log(produkTersedia);
 console.log(produkUnggulan);

  grid.innerHTML = markupProduk;
  ringkasan.textContent = `${produkTersedia.length} produk tersedia dari ${produkUmkm.length} data.`;
  unggulan.textContent = produkUnggulan
    ? `Produk unggulan: ${produkUnggulan.nama}`
    : "Belum ada produk unggulan.";

  console.table(produkUmkm);
}

document.addEventListener("DOMContentLoaded", renderProduk);

