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

// rupiah formatter
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

// status stok
function statusStok(stok) {
  if (stok === 0) {
    return { label: "Habis", className: "empty" };
  }

  if (stok <= 5) {
    return { label: "Stok terbatas", className: "warning" };
  }

  return { label: "Tersedia", className: "" };
}

//label kategori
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

// kartu produk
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

  return produk.harga - (produk.harga * produk.diskonPersen) / 100;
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

function buatElemenProduk(produk) {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const title = document.createElement("h3");
  title.textContent = produk.nama;

  const category = document.createElement("p");
  category.classList.add("category-note");
  category.textContent = produk.kategori;

  const price = document.createElement("p");
  price.classList.add("price");
  price.textContent = formatRupiah(produk.harga);

  const stock = document.createElement("span");
  const status = statusStok(produk.stok);
  stock.classList.add("stock-badge");
  if (status.className) {
    stock.classList.add(status.className);
  }
  stock.textContent = status.label;

  // tombol yang disembunyikan untuk menampilkan detail produk
  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Sembunyikan";
  removeButton.classList.add("ghost-button");

  removeButton.addEventListener("click", () => {
    card.remove();
    produkStatus.textContent =
      "Satu kartu disembunyikan dari tampilan sementara.";
  });

  card.append(title, category, price, stock);

  card.append(removeButton);
  return card;
}

function buatEmptyState(kategori) {
  const empty = document.createElement("p");
  empty.classList.add("empty-state");
  empty.textContent = `Belum ada produk pada kategori ${kategori}.`;
  return empty;
}

// dom p11
const produkGrid = document.querySelector("#produk-grid");
const produkStatus = document.querySelector("#produk-status");
const tombolFilter = document.querySelectorAll("[data-filter]");

function renderProduk(kategoriAktif = "Semua") {
  if (!produkGrid || !produkStatus) {
    console.warn("Target render produk tidak ditemukan.");
    return;
  }

  const produkTampil =
    kategoriAktif === "Semua"
      ? produkUmkm
      : produkUmkm.filter((produk) => produk.kategori === kategoriAktif);

  produkGrid.replaceChildren();

  if (produkTampil.length === 0) {
    produkGrid.append(buatEmptyState(kategoriAktif));
    produkStatus.textContent = "0 produk ditemukan.";
    return;
  }

  produkTampil.forEach((produk) => {
    produkGrid.append(buatElemenProduk(produk));
  });

  produkStatus.textContent = `${produkTampil.length} produk ditampilkan.`;
}

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", (event) => {
    const tombolAktif = event.currentTarget;
    const kategori = tombolAktif.dataset.filter;

    tombolFilter.forEach((item) => item.classList.remove("is-active"));
    tombolAktif.classList.add("is-active");

    renderProduk(kategori);
  });
});

const tombolSemua = document.querySelector('[data-filter="Semua"]');
if (tombolSemua) {
  tombolSemua.classList.add("is-active");
}

renderProduk("Semua");
