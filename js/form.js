const form = document.querySelector("#form-kontak");
const preview = document.querySelector("#preview-form");
const statusSuccess = document.querySelector(".status-success");
const formFeedback = document.querySelector("#form-feedback");
const fields = [
  "nama",
  "email",
  "nomor-WhatsApp",
  "paket",
  "pesan",
  "setuju",
].map((id) => document.querySelector(`#${id}`));
const topikInputs = document.querySelectorAll('input[name="topik"]');

function getFieldError(field) {
  const validity = field.validity;

  if (validity.valueMissing) return "Bagian ini wajib diisi.";
  if (validity.typeMismatch) return "Format data belum sesuai.";
  if (validity.tooShort) return `Isi minimal ${field.minLength} karakter.`;
  if (validity.patternMismatch)
    return "Format belum sesuai contoh yang diminta.";

  return "";
}

console.log(fields);

function tampilkanError(field, pesan) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setCustomValidity(pesan);
  field.setAttribute("aria-invalid", pesan ? "true" : "false");

  if (error) {
    error.textContent = pesan;
  }
}

function validasiField(field) {
  field.setCustomValidity("");
  const pesan = getFieldError(field);
  tampilkanError(field, pesan);
  return pesan === "";
}

function tampilkanPreview() {
  const data = new FormData(form);
  preview.textContent = [
    `Nama: ${data.get("nama")}`,
    `Email: ${data.get("email")}`,
    `Nomor WhatsApp: ${data.get("nomor-WhatsApp")}`,
    `Waktu: ${data.get("pilihan-waktu")}`,
    `Paket: ${data.get("paket")}`,
    `Topik: ${data.get("topik")}`,
    `Pesan: ${data.get("pesan")}`,
  ].join("\n");

  formFeedback.textContent = "Form valid. Preview berhasil dibuat.";
  formFeedback.classList.add("success");
}

const STORAGE_KEY = "zeze-collection-preferensi-kontak";

function simpanPreferensi() {
  const data = new FormData(form);
  const preferensi = {
    paket: data.get("paket"),
    topik: data.get("topik"),
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferensi));
}

function muatPreferensi() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (!tersimpan) return;

    const preferensi = JSON.parse(tersimpan);
    document.querySelector("#paket").value = preferensi.paket ?? "";
    const topik = document.querySelector(
      `input[name="topik"][value="${preferensi.topik}"]`,
    );
    if (topik) topik.checked = true;
  } catch (error) {
    console.warn("Preferensi tidak valid.", error);
    localStorage.removeItem(STORAGE_KEY);
  }
}

function hapusPreferensi() {
  localStorage.removeItem(STORAGE_KEY);
  document.querySelector("#paket").value = "";
  topikInputs.forEach((input) => (input.checked = false));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const semuaValid = fields.every((field) => validasiField(field));
  const topikValid = Array.from(topikInputs).some((input) => input.checked);

  if (!semuaValid || !topikValid || !form.checkValidity()) {
    formFeedback.textContent = "Periksa kembali bagian yang ditandai.";
    formFeedback.classList.remove("success");
    form.reportValidity();
    form.querySelector(":invalid")?.focus();
    return;
  }

  tampilkanPreview();
});

document
  .querySelector("#simpan-preferensi")
  .addEventListener("click", simpanPreferensi);
document
  .querySelector("#hapus-preferensi")
  .addEventListener("click", hapusPreferensi);

muatPreferensi();

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const data = new FormData(form);
//   preview.textContent = [
//     `Nama: ${data.get("nama")}`,
//     `Email: ${data.get("email")}`,
//     `Nomor WhatsApp: ${data.get("nomor-WhatsApp")}`,
//     `Waktu: ${data.get("pilihan-waktu")}`,
//     `Paket: ${data.get("paket")}`,
//     `Topik: ${data.get("topik")}`,
//     `Pesan: ${data.get("pesan")}`,
//   ].join("\n");

//   statusSuccess.hidden = false;
// });
