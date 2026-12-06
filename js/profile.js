document.addEventListener("DOMContentLoaded", function () {
  const auth = window.EduConnectAuth;
  const account = auth && auth.getCurrentUser();
  const tabs = document.querySelectorAll(".profile-tab");
  const contents = document.querySelectorAll(".profile-tab-content");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (item) { item.classList.remove("active"); });
      contents.forEach(function (content) { content.classList.remove("active"); });
      tab.classList.add("active");
      const target = document.getElementById(tab.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  if (location.hash === "#journey") {
    const journeyTab = document.querySelector('[data-tab="journey"]');
    if (journeyTab) journeyTab.click();
  }
  if (!account) return;

  function displayValue(value) {
    return typeof value === "string" && value.trim() ? value.trim() : "-";
  }

  function validPhoto(value) {
    return typeof value === "string" && /^data:image\/(?:jpeg|png);base64,/.test(value);
  }

  function renderProfile(user) {
    const name = user.fullName || user.name || "Pengguna EduConnect";
    const valueById = {
      profileName: name,
      profileUsername: "@" + displayValue(user.username).replace(/^@/, ""),
      profileEmail: displayValue(user.email),
      profileLevel: displayValue(user.level),
      profileClass: displayValue(user.schoolClass),
      profileSchool: displayValue(user.school),
      profileBio: displayValue(user.bio),
      profileJoined: user.createdAt
        ? new Date(user.createdAt).toLocaleDateString("id-ID", { month: "long", year: "numeric" })
        : "-",
    };
    Object.keys(valueById).forEach(function (id) {
      const element = document.getElementById(id);
      if (element) element.textContent = valueById[id];
    });

    const photo = document.querySelector("#profilePhoto img");
    if (photo) {
      if (validPhoto(user.photo)) photo.src = user.photo;
      photo.alt = "Foto profil " + name;
    }
  }

  function getSavedMaterialIds() {
    try {
      const key = auth.getAccountStorageKey("educonnectSavedMaterials", account.id);
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(saved) ? saved.filter(function (id) { return typeof id === "string"; }) : [];
    } catch (error) {
      return null;
    }
  }

  function renderSavedMaterials() {
    const container = document.getElementById("savedMaterialsList");
    if (!container) return;
    container.replaceChildren();
    const savedIds = getSavedMaterialIds();
    if (savedIds === null) {
      container.appendChild(makeEmpty("Daftar materi tersimpan tidak dapat dibaca."));
      return;
    }
    if (!savedIds.length) {
      container.appendChild(makeEmpty("Belum ada materi yang disimpan di akun ini."));
      return;
    }

    const catalog = window.EDUCONNECT_MATERIALS_DATA;
    savedIds.forEach(function (id) {
      const material = catalog && catalog.findMaterialById(id);
      const link = document.createElement("a");
      link.className = "profile-question d-block text-decoration-none";
      link.href = "detail-materi.html?id=" + encodeURIComponent(id);
      const title = document.createElement("h3");
      title.textContent = material ? material.title : "Materi tersimpan";
      const meta = document.createElement("div");
      const subject = document.createElement("span");
      subject.textContent = material ? material.mapel : "Materi EduConnect";
      const savedLabel = document.createElement("span");
      savedLabel.textContent = "Tersimpan";
      meta.append(subject, savedLabel);
      link.append(title, meta);
      container.appendChild(link);
    });
  }

  function makeEmpty(text) {
    const message = document.createElement("p");
    message.className = "journey-note";
    message.textContent = text;
    return message;
  }

  renderProfile(account);
  renderSavedMaterials();

  const form = document.getElementById("profileForm");
  if (!form) return;

  const fieldIds = ["fullName", "username", "email", "level", "schoolClass", "school", "bio"];
  fieldIds.forEach(function (id) {
    const field = document.getElementById(id);
    if (field) field.value = account[id] || "";
  });

  const photoInput = document.getElementById("photoInput");
  const photoPreview = document.getElementById("photoPreview");
  const toast = document.getElementById("profileToast");
  const toastIcon = toast && toast.querySelector("i");
  let selectedPhoto = validPhoto(account.photo) ? account.photo : "";

  function showMessage(message, isError) {
    if (!toast) {
      window.alert(message);
      return;
    }
    toast.querySelector("span").textContent = message;
    toast.setAttribute("role", isError ? "alert" : "status");
    toast.style.backgroundColor = isError ? "#dc2626" : "#16a34a";
    if (toastIcon) {
      toastIcon.className = isError ? "bi bi-exclamation-circle-fill" : "bi bi-check-circle-fill";
    }
    toast.classList.add("show");
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, isError ? 4000 : 1200);
  }

  function renderPhotoPreview() {
    photoPreview.replaceChildren();
    if (selectedPhoto) {
      const image = document.createElement("img");
      image.src = selectedPhoto;
      image.alt = "Pratinjau foto profil";
      image.style.width = "100%";
      image.style.height = "100%";
      image.style.objectFit = "cover";
      photoPreview.appendChild(image);
    } else {
      const icon = document.createElement("i");
      icon.className = "bi bi-person";
      photoPreview.appendChild(icon);
    }
  }

  renderPhotoPreview();

  if (photoInput) {
    photoInput.addEventListener("change", function () {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        showMessage("Foto harus berformat JPG atau PNG.", true);
        photoInput.value = "";
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        showMessage("Ukuran foto maksimal 2 MB.", true);
        photoInput.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = function (event) {
        selectedPhoto = event.target.result;
        renderPhotoPreview();
      };
      reader.onerror = function () {
        showMessage("Foto tidak dapat dibaca. Silakan pilih file lain.", true);
      };
      reader.readAsDataURL(file);
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const values = {};
    fieldIds.forEach(function (id) {
      const field = document.getElementById(id);
      values[id] = field ? field.value.trim() : "";
    });
    const email = values.email.toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const requiredFields = ["fullName", "username", "email", "level", "schoolClass"];
    const missing = requiredFields.find(function (id) { return !values[id]; });
    if (missing) {
      showMessage("Nama, username, email, tingkat sekolah, dan kelas wajib diisi.", true);
      document.getElementById(missing).focus();
      return;
    }
    if (!emailPattern.test(email)) {
      showMessage("Masukkan alamat email dengan format yang benar.", true);
      document.getElementById("email").focus();
      return;
    }

    const result = auth.readAccounts();
    if (!result.users) {
      showMessage(result.error || "Data akun tidak dapat dibaca.", true);
      return;
    }
    const duplicate = result.users.some(function (user) {
      return user.id !== account.id && user.email.toLowerCase() === email;
    });
    if (duplicate) {
      showMessage("Email sudah digunakan akun lain.", true);
      document.getElementById("email").focus();
      return;
    }

    const userIndex = result.users.findIndex(function (user) { return user.id === account.id; });
    if (userIndex < 0) {
      showMessage("Akun aktif tidak ditemukan. Silakan masuk kembali.", true);
      return;
    }
    const updated = Object.assign({}, result.users[userIndex], values, {
      name: values.fullName,
      email: email,
      photo: selectedPhoto,
    });
    result.users[userIndex] = updated;
    if (!auth.saveAccounts(result.users)) {
      showMessage("Profil gagal disimpan. Periksa ruang penyimpanan browser.", true);
      return;
    }
    showMessage("Profil berhasil disimpan.", false);
    window.setTimeout(function () { window.location.href = "profile.html"; }, 850);
  });
});