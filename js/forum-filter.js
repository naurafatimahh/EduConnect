// Buka/tutup dropdown ditangani materi.js, yang harus dimuat lebih dulu.
document.addEventListener("DOMContentLoaded", () => {
  const cari = document.getElementById("searchInput");

  function saring() {
    const query = cari.value.toLowerCase().trim();
    const jenjang = document.getElementById("levelLabel").textContent.trim();
    const mapel = document.getElementById("subjectLabel").textContent.trim();
    let tampil = 0;

    document.querySelectorAll(".forum-feed .card-forum").forEach((kartu) => {
      const teks = (selector) =>
        kartu.querySelector(selector).textContent.trim();
      const cocok =
        kartu.textContent.toLowerCase().includes(query) &&
        (jenjang === "Pilih Jenjang" || teks(".badge-forum-jenjang") === jenjang) &&
        (mapel === "Pilih Mata Pelajaran" || teks(".badge-forum-mapel") === mapel);
      kartu.hidden = !cocok;
      if (cocok) tampil++;
    });
    document.getElementById("filterKosong").hidden = tampil > 0;
  }

  cari.addEventListener("input", saring);
  document
    .querySelectorAll(".filter-row .dropdown-option")
    .forEach((opsi) => opsi.addEventListener("click", saring));
  saring();
});
