document.addEventListener("DOMContentLoaded", function () {
  const elemenAnimasi = document.querySelectorAll(
    ".banner-box, .search-container, .search-forum-box, .card-jenjang, .card-pertanyaan, .card-forum",
  );

  elemenAnimasi.forEach(function (elemen, index) {
    elemen.classList.add("fade-in-awal");

    setTimeout(function () {
      elemen.classList.add("fade-in-tampil");
    }, 70 * index);
  });

  // Filter "Pertanyaan Terbaru" sesuai jenjang; klik lagi untuk tampilkan semua.
  const kartuJenjang = document.querySelectorAll(".card-jenjang[data-jenjang]");

  kartuJenjang.forEach(function (kartu) {
    kartu.addEventListener("click", function (event) {
      event.preventDefault();
      const pilih = kartu.classList.contains("active")
        ? ""
        : kartu.dataset.jenjang;

      kartuJenjang.forEach(function (k) {
        const aktif = k.dataset.jenjang === pilih;
        k.classList.toggle("active", aktif);
        k.setAttribute("aria-pressed", aktif);
      });

      document.querySelectorAll(".card-pertanyaan").forEach(function (item) {
        const jenjang = item.querySelector(".badge-jenjang").textContent.trim();
        item.hidden = pilih !== "" && jenjang !== pilih;
      });
    });
  });

  // Sapaan pakai nama depan akun yang sedang masuk.
  const namaSapaan = document.getElementById("namaSapaan");
  if (namaSapaan) {
    try {
      const sesi = JSON.parse(
        localStorage.getItem("educonnectSession") ||
          sessionStorage.getItem("educonnectSession"),
      );
      if (sesi.fullName) {
        namaSapaan.textContent = ", " + sesi.fullName.trim().split(/\s+/)[0];
      }
    } catch (e) {} // tanpa nama, sapaan tetap "Halo!"
  }

  // Ringkasan Perjalanan Belajar di Beranda.
  // shortcut: hitungan minggu sama dengan journey.js, satukan kalau aturannya berubah.
  const targetBar = document.getElementById("targetBar");

  if (targetBar) {
    const data = bacaPerjalanan();
    const materi = data.learned;
    const tanya = data.questions;
    const jawab = data.answers;

    const now = new Date();
    const senin = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - ((now.getDay() + 6) % 7),
    ).getTime();
    const selesai = materi.concat(tanya, jawab).filter(function (x) {
      return x.time >= senin;
    }).length;
    const target =
      parseInt(localStorage.getItem("educonnectWeeklyTarget"), 10) || 3;
    const persen = Math.min(100, Math.round((selesai / target) * 100));

    targetBar.setAttribute("aria-valuenow", persen);
    targetBar.firstElementChild.style.width = persen + "%";
    document.getElementById("targetTeks").textContent =
      selesai + " dari " + target + " aktivitas";
    const edu = hitungEduPoints(data);
    // Badge: isi hanya dari konstanta di journey-data.js, jadi aman lewat innerHTML.
    const ikon = {
      "Helpful Friend": "bi-hand-thumbs-up-fill",
      "Active Learner": "bi-lightning-charge-fill",
    };
    document.getElementById("badgeHitung").textContent =
      edu.badges.filter(function (b) {
        return b.dapat;
      }).length +
      " dari " +
      edu.badges.length +
      " diraih";
    document.getElementById("daftarBadge").innerHTML = edu.badges
      .map(function (b) {
        const jumlah = Math.min(b.jumlah, b.target);
        return (
          '<li class="col-12 col-md-6"><div class="badge-kartu' +
          (b.dapat ? "" : " terkunci") +
          '"><span class="badge-medali" aria-hidden="true"><i class="bi ' +
          (ikon[b.nama] || "bi-award-fill") +
          '"></i></span><div class="flex-grow-1"><strong>' +
          b.nama +
          "</strong><small>" +
          b.syarat +
          "</small>" +
          (b.dapat
            ? '<span class="badge-status"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Diraih</span>'
            : '<progress max="' +
              b.target +
              '" value="' +
              jumlah +
              '" aria-label="Progress ' +
              b.nama +
              '"></progress><span class="badge-status"><i class="bi bi-lock-fill" aria-hidden="true"></i> ' +
              jumlah +
              " dari " +
              b.target +
              ", " +
              (b.target - jumlah) +
              " lagi!</span>") +
          "</div></div></li>"
        );
      })
      .join("");

    document.getElementById("eduLevelHome").textContent = edu.level;
    document.getElementById("eduPoinHome").textContent = edu.poin;
    document.getElementById("eduSisaHome").textContent =
      50 - edu.keLevel + " poin lagi ke Level " + (edu.level + 1);
    const eduBar = document.getElementById("eduBarHome");
    eduBar.setAttribute("aria-valuenow", edu.keLevel);
    eduBar.firstElementChild.style.width = edu.keLevel * 2 + "%";
    document.getElementById("jumlahMateri").textContent = materi.length;
    document.getElementById("jumlahTanya").textContent = tanya.length;
    document.getElementById("jumlahJawab").textContent = jawab.length;
  }

  const inputCari = document.getElementById("inputCari");
  const tombolHapus = document.getElementById("tombolHapusCari");

  if (inputCari && tombolHapus) {
    const sinkron = function () {
      tombolHapus.classList.toggle("tampil", inputCari.value.length > 0);
    };

    inputCari.addEventListener("input", sinkron);
    tombolHapus.addEventListener("click", function () {
      inputCari.value = "";
      sinkron();
      inputCari.focus();
    });
    sinkron();
  }
});

const profileKey = "educonnectFigmaProfile";
const profileDefaults = {
  fullName: "Naura",
  username: "naurafatimah",
  email: "naurff@gmail.com",
  level: "SMA/SMK",
  schoolClass: "Kelas 11",
  school: "SMK Yadika 12",
  bio: "",
  photo: "",
};

let profile;
try {
  profile = Object.assign(
    {},
    profileDefaults,
    JSON.parse(localStorage.getItem(profileKey) || "{}"),
  );
} catch (error) {
  profile = Object.assign({}, profileDefaults);
}

document.querySelectorAll(".profile-tab").forEach(function (button) {
  button.addEventListener("click", function () {
    document.querySelectorAll(".profile-tab").forEach(function (tab) {
      tab.classList.remove("active");
    });
    document
      .querySelectorAll(".profile-tab-content")
      .forEach(function (content) {
        content.classList.remove("active");
      });
    button.classList.add("active");
    const content = document.getElementById(button.dataset.tab);
    if (content) content.classList.add("active");
  });
});

const profileName = document.getElementById("profileName");
if (profileName) {
  profileName.textContent = profile.fullName;
  document.getElementById("profileUsername").textContent =
    "@" + profile.username;
  document.getElementById("profileEmail").textContent = profile.email;
  document.getElementById("profileLevel").textContent = profile.level;
  document.getElementById("profileClass").textContent = profile.schoolClass;
  document.getElementById("profileSchool").textContent = profile.school || "-";

  if (profile.photo) {
    const photo = document.getElementById("profilePhoto");
    photo.innerHTML =
      '<img src="' +
      profile.photo +
      '" alt="Foto Profil ' +
      profile.fullName +
      '">';
  }
}

const profileForm = document.getElementById("profileForm");
if (profileForm) {
  const fieldIds = [
    "fullName",
    "username",
    "email",
    "level",
    "schoolClass",
    "school",
    "bio",
  ];
  fieldIds.forEach(function (id) {
    const field = document.getElementById(id);
    if (field) field.value = profile[id] || "";
  });

  let selectedPhoto = profile.photo || "";
  const photoInput = document.getElementById("photoInput");
  const photoPreview = document.getElementById("photoPreview");

  if (selectedPhoto) {
    photoPreview.style.backgroundImage = 'url("' + selectedPhoto + '")';
    photoPreview.innerHTML = "";
  }

  photoInput.addEventListener("change", function () {
    const file = photoInput.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      alert("Foto harus berformat JPG atau PNG.");
      photoInput.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Ukuran foto maksimal 2 MB.");
      photoInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      selectedPhoto = event.target.result;
      photoPreview.style.backgroundImage = 'url("' + selectedPhoto + '")';
      photoPreview.innerHTML = "";
    };
    reader.readAsDataURL(file);
  });

  profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!profileForm.checkValidity()) {
      profileForm.reportValidity();
      return;
    }

    const data = {};
    fieldIds.forEach(function (id) {
      data[id] = document.getElementById(id).value.trim();
    });
    data.photo = selectedPhoto;
    localStorage.setItem(profileKey, JSON.stringify(data));

    const toast = document.getElementById("profileToast");
    if (toast) {
      toast.classList.add("show");
      setTimeout(function () {
        window.location.href = "profile.html";
      }, 850);
    } else {
      window.location.href = "profile.html";
    }
  });
}
