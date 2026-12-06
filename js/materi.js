document.addEventListener("DOMContentLoaded", () => {
  const isMateriHubPage = document.body.dataset.page === "materi";
  const params = new URLSearchParams(window.location.search);

  if (isMateriHubPage) {
    const jenjangParam = params.get("jenjang");
    const queryParam = params.get("q");
    if (jenjangParam) {
      const normalized =
        jenjangParam === "SMA/SMK" || jenjangParam === "SMA/K"
          ? "SMA/K"
          : "SMP";
      window.location.replace(
        `kategori.html?jenjang=${encodeURIComponent(normalized)}`,
      );
      return;
    }
    if (queryParam) {
      window.location.replace(
        `pertanyaan.html?q=${encodeURIComponent(queryParam)}`,
      );
      return;
    }
  }

  // Logika dropdown filter (digunakan juga oleh forum.html & forum-filter.js)
  document.querySelectorAll("[data-dropdown]").forEach((dropdown) => {
    const trigger = dropdown.querySelector(".filter-button");
    const menu = dropdown.querySelector(".dropdown-menu");
    if (!trigger || !menu) return;

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !menu.classList.contains("is-open");
      document
        .querySelectorAll(".dropdown-menu.is-open")
        .forEach((otherMenu) => {
          if (otherMenu !== menu) {
            otherMenu.classList.remove("is-open");
            otherMenu
              .closest("[data-dropdown]")
              ?.querySelector(".filter-button")
              ?.setAttribute("aria-expanded", "false");
          }
        });
      menu.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    menu.querySelectorAll(".dropdown-option").forEach((option) => {
      option.addEventListener("click", () => {
        const value = option.dataset.value || option.textContent.trim();
        const label = dropdown.querySelector("span[id]");
        if (label) label.textContent = value;
        menu
          .querySelectorAll(".dropdown-option")
          .forEach((item) => item.classList.remove("selected"));
        option.classList.add("selected");
        menu.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        filterMaterials();
      });
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-dropdown]")) {
      document.querySelectorAll(".dropdown-menu.is-open").forEach((menu) => {
        menu.classList.remove("is-open");
        menu
          .closest("[data-dropdown]")
          ?.querySelector(".filter-button")
          ?.setAttribute("aria-expanded", "false");
      });
    }
  });

  const jenjangDipilih = params.get("jenjang");
  const levelLabel = document.getElementById("levelLabel");
  if (
    levelLabel &&
    (jenjangDipilih === "SMP" || jenjangDipilih === "SMA/SMK")
  ) {
    levelLabel.textContent = jenjangDipilih;
    document
      .querySelectorAll(".level-menu .dropdown-option")
      .forEach((option) => {
        option.classList.toggle(
          "selected",
          option.dataset.value === jenjangDipilih,
        );
      });
  }

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    const initialQuery = params.get("q") || "";
    searchInput.value = initialQuery;
    searchInput.addEventListener("input", filterMaterials);
    if (initialQuery) filterMaterials();
  }
  if (jenjangDipilih) filterMaterials();

  function filterMaterials() {
    const list = document.getElementById("materialList");
    if (!list) return;
    const query = (document.getElementById("searchInput")?.value || "")
      .toLowerCase()
      .trim();
    const level =
      document.getElementById("levelLabel")?.textContent.trim() || "";
    const subject =
      document.getElementById("subjectLabel")?.textContent.trim() || "";
    const cards = [...list.querySelectorAll(".material-card")];
    let visible = 0;

    cards.forEach((card) => {
      const textMatch = card.textContent.toLowerCase().includes(query);
      const levelMatch =
        !level ||
        level === "Pilih Jenjang" ||
        card.dataset.level === level ||
        (level === "SMA/SMK" && card.dataset.level === "SMK");
      const subjectMatch =
        !subject ||
        subject === "Pilih Mata Pelajaran" ||
        card.dataset.subject === subject;
      const show = textMatch && levelMatch && subjectMatch;
      card.style.display = show ? "flex" : "none";
      if (show) visible++;
    });
    const empty = document.getElementById("emptyState");
    if (empty) empty.style.display = visible ? "none" : "block";
  }

  document.querySelectorAll(".pagination .page-button").forEach((button) => {
    button.addEventListener("click", () => {
      const buttons = [
        ...document.querySelectorAll(".pagination .page-button"),
      ];
      if (
        button.classList.contains("prev") ||
        button.classList.contains("next")
      )
        return;
      buttons.forEach((item) => item.classList.remove("current"));
      button.classList.add("current");
      buttons.forEach((item) => item.removeAttribute("aria-current"));
      button.setAttribute("aria-current", "page");
    });
  });

  // Inisialisasi dinamis halaman detail-materi.html dari materi-data.js
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const detailTitleEl = document.getElementById("detailTitle");
  const completeButton = document.getElementById("completeLesson");
  const saveButton = document.getElementById("saveLesson");

  if (detailTitleEl && window.EDUCONNECT_MATERIALS_DATA) {
    const { DEFAULT_DETAIL_MATERIAL, findMaterialById, findSubjectById } =
      window.EDUCONNECT_MATERIALS_DATA;
    const idParam = params.get("id");
    const mapelParam = params.get("mapel");
    const jenjangParam = params.get("jenjang");

    const material =
      (idParam && findMaterialById(idParam)) || DEFAULT_DETAIL_MATERIAL;
    const subjectObj = findSubjectById(mapelParam || material.mapelId);
    const displayJenjang = jenjangParam || material.jenjang;
    const displayMapel = subjectObj ? subjectObj.name : material.mapel;
    const mapelIdForLink = subjectObj ? subjectObj.id : material.mapelId;

    document.title = `${material.title} | EduConnect`;
    detailTitleEl.textContent = material.title;

    const videoFrame = document.getElementById("detailVideoFrame");
    if (videoFrame) {
      videoFrame.setAttribute(
        "aria-label",
        `Pratinjau video materi ${material.title}`,
      );
    }

    const videoTimeEl = document.getElementById("detailVideoTime");
    if (videoTimeEl) videoTimeEl.textContent = material.videoTime;

    const aboutEl = document.getElementById("detailAbout");
    if (aboutEl) aboutEl.textContent = material.about;

    const subjectEl = document.getElementById("detailSubject");
    if (subjectEl) subjectEl.textContent = displayMapel;

    const jenjangEl = document.getElementById("detailJenjang");
    if (jenjangEl) jenjangEl.textContent = displayJenjang;

    const durationEl = document.getElementById("detailDuration");
    if (durationEl) durationEl.textContent = material.duration;

    const difficultyEl = document.getElementById("detailDifficulty");
    if (difficultyEl) difficultyEl.textContent = material.difficulty;

    const teacherEl = document.getElementById("detailTeacher");
    if (teacherEl) teacherEl.textContent = material.teacher;

    const goalsEl = document.getElementById("detailGoals");
    if (goalsEl && Array.isArray(material.goals)) {
      goalsEl.innerHTML = material.goals
        .map(
          (goal) =>
            `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg><span>${escapeHtml(goal)}</span></li>`,
        )
        .join("");
    }

    const breadcrumbEl = document.getElementById("detailBreadcrumb");
    if (breadcrumbEl) {
      const hasSubjectRoute = Boolean(subjectObj);
      const backHref = hasSubjectRoute
        ? `pertanyaan.html?jenjang=${encodeURIComponent(subjectObj.level)}&mapel=${encodeURIComponent(mapelIdForLink)}`
        : "materi.html";

      breadcrumbEl.innerHTML = `
        <a href="${backHref}" class="breadcrumb-back" aria-label="Kembali ke daftar materi">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
        </a>
        <a href="materi.html" class="breadcrumb-link">Materi &amp; Pertanyaan</a>
        ${
          hasSubjectRoute
            ? `<span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
               <a href="kategori.html?jenjang=${encodeURIComponent(subjectObj.level)}" class="breadcrumb-link">${escapeHtml(subjectObj.level)}</a>
               ${
                 subjectObj.isKejuruan
                   ? `<span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
                      <a href="kategori.html?jenjang=SMA%2FK&kejuruan=open" class="breadcrumb-link">Mata Pelajaran Kejuruan</a>`
                   : ""
               }
               <span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
               <a href="${backHref}" class="breadcrumb-link">${escapeHtml(displayMapel)}</a>`
            : ""
        }
        <span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
        <span class="breadcrumb-current">${escapeHtml(material.title)}</span>
      `;
    }

    if (completeButton) {
      completeButton.dataset.id = material.id;
      completeButton.dataset.subject = displayMapel;
      completeButton.dataset.level = displayJenjang;
    }
    if (saveButton) {
      saveButton.dataset.id = material.id;
    }
  }

  // Handler tombol detail-materi.html (simpan & selesai)
  if (completeButton) {
    const key = "educonnectLearned";
    const read = () => {
      try {
        return JSON.parse(localStorage.getItem(key) || "[]");
      } catch (e) {
        return [];
      }
    };
    const render = (done) => {
      completeButton.classList.toggle("saved", done);
      completeButton.setAttribute("aria-pressed", String(done));
      completeButton.querySelector("span").textContent = done
        ? "Materi Selesai"
        : "Tandai Selesai";
    };
    const { id, subject, level } = completeButton.dataset;
    render(read().some((item) => item.id === id));

    completeButton.addEventListener("click", () => {
      let list = read();
      const done = !list.some((item) => item.id === id);
      list = list.filter((item) => item.id !== id);
      if (done) {
        list.unshift({
          id,
          subject,
          level,
          title: document.querySelector(".detail-title").textContent.trim(),
          time: Date.now(),
        });
      }
      localStorage.setItem(key, JSON.stringify(list));
      render(done);
    });
  }

  if (saveButton) {
    let accountId = "anonymous";
    try {
      accountId = localStorage.getItem("educonnectCurrentUser") || accountId;
    } catch (error) {
      accountId = "anonymous";
    }
    const saveKey = `educonnectSavedMaterials:${accountId}`;
    const materialId = saveButton.dataset.id || "integral-tentu";
    const saveStatus = document.createElement("span");
    saveStatus.className = "small text-danger d-block text-center mt-2";
    saveStatus.setAttribute("role", "status");
    saveButton.parentElement.appendChild(saveStatus);
    const readSaved = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(saveKey) || "[]");
        if (!Array.isArray(saved)) throw new Error("Invalid saved materials");
        return saved;
      } catch (error) {
        saveStatus.textContent = "Daftar materi tersimpan tidak dapat dibaca.";
        return [];
      }
    };
    const renderSaved = (isSaved) => {
      saveButton.classList.toggle("saved", isSaved);
      saveButton.querySelector("span").textContent = isSaved
        ? "Materi Tersimpan"
        : "Simpan Materi";
      saveButton.setAttribute("aria-pressed", String(isSaved));
    };

    renderSaved(readSaved().includes(materialId));

    saveButton.addEventListener("click", () => {
      let savedIds = readSaved();
      const isSaved = !savedIds.includes(materialId);
      savedIds = savedIds.filter((item) => item !== materialId);
      if (isSaved) savedIds.unshift(materialId);
      try {
        localStorage.setItem(saveKey, JSON.stringify(savedIds));
        saveStatus.textContent = "";
      } catch (error) {
        saveStatus.textContent = "Materi gagal disimpan. Periksa penyimpanan browser.";
        return;
      }
      renderSaved(isSaved);
    });
  }
});
