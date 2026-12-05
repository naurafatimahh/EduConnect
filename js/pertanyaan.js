document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page !== "pertanyaan") return;
  const app = document.getElementById("pertanyaanApp");
  const data = window.EDUCONNECT_MATERIALS_DATA;
  if (!app || !data) return;

  const { ICONS, SMP_SUBJECTS, SMAK_SUBJECTS, MATERIALS, findSubjectById } = data;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeLevel(rawLevel) {
    if (rawLevel === "SMA/K" || rawLevel === "SMA/SMK") return "SMA/K";
    return "SMP";
  }

  const params = new URLSearchParams(window.location.search);
  const mapelParam = params.get("mapel");
  const jenjangParam = params.get("jenjang");

  const matchedSubject = mapelParam ? findSubjectById(mapelParam) : null;
  const activeLevel = matchedSubject
    ? matchedSubject.level
    : normalizeLevel(jenjangParam);

  const subject = matchedSubject
    ? matchedSubject
    : mapelParam
      ? {
          id: mapelParam,
          name: mapelParam,
          title: mapelParam.toUpperCase(),
          icon: "book",
          level: activeLevel,
          isKejuruan: false,
        }
      : activeLevel === "SMA/K"
        ? SMAK_SUBJECTS[0]
        : SMP_SUBJECTS[0];

  let searchQuery = params.get("q") || "";

  document.title = `Materi ${subject.name} (${subject.level}) | EduConnect`;

  const subjectMaterials = MATERIALS.filter(
    (item) => item.mapelId === subject.id && item.jenjang === subject.level,
  );

  app.innerHTML = `
    <nav class="materi-breadcrumb" aria-label="Breadcrumb">
      <a href="kategori.html?jenjang=${encodeURIComponent(subject.level)}" class="breadcrumb-back" aria-label="Kembali ke Kategori Pelajaran">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="19" y1="12" x2="5" y2="12"/>
          <polyline points="12 19 5 12 12 5"/>
        </svg>
      </a>
      <a href="materi.html" class="breadcrumb-link">Materi &amp; Pertanyaan</a>
      <span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
      <a href="kategori.html?jenjang=${encodeURIComponent(subject.level)}" class="breadcrumb-link">${escapeHtml(subject.level)}</a>
      ${
        subject.isKejuruan
          ? `<span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
             <a href="kategori.html?jenjang=SMA%2FK&kejuruan=open" class="breadcrumb-link">Mata Pelajaran Kejuruan</a>`
          : ""
      }
      <span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
      <span class="breadcrumb-current">${escapeHtml(subject.name)}</span>
    </nav>

    <section class="list-header-bar">
      <div class="level-summary-card">
        <span class="summary-icon-box" aria-hidden="true">${ICONS[subject.icon] || ICONS.book}</span>
        <div>
          <h1 class="summary-title">${escapeHtml(subject.isKejuruan ? subject.name : subject.title)}</h1>
          <p class="summary-subtitle">${escapeHtml(subject.level)}</p>
        </div>
      </div>

      <form id="subjectSearchForm" class="search-form" role="search">
        <div class="search-input-wrap">
          <svg class="search-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            id="subjectSearchInput"
            class="search-input"
            placeholder="Cari judul materi..."
            value="${escapeHtml(searchQuery)}"
            aria-label="Cari judul materi"
          />
        </div>
        <button type="submit" class="action-btn action-btn-primary search-submit-btn">Cari</button>
      </form>
    </section>

    <div class="list-toolbar">
      <p class="list-count-text" id="materialCountText"></p>
      <div id="clearSearchWrap"></div>
    </div>

    <section id="materialResultsContainer" aria-label="Daftar materi pembelajaran"></section>
  `;

  const searchForm = document.getElementById("subjectSearchForm");
  const searchInput = document.getElementById("subjectSearchInput");
  const countText = document.getElementById("materialCountText");
  const clearWrap = document.getElementById("clearSearchWrap");
  const resultsContainer = document.getElementById("materialResultsContainer");

  function renderMaterials() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = subjectMaterials.filter((mat) =>
      query ? mat.title.toLowerCase().includes(query) : true,
    );

    countText.innerHTML = `
      Menampilkan <strong>${filtered.length}</strong> materi untuk <strong>${escapeHtml(subject.name)}</strong> (${escapeHtml(subject.level)})${
        query ? ` dengan kata kunci "<strong>${escapeHtml(searchQuery)}</strong>"` : ""
      }
    `;

    clearWrap.innerHTML = query
      ? '<button type="button" id="clearSubjectSearchBtn" class="action-btn action-btn-outline action-btn-sm">Reset Pencarian</button>'
      : "";

    const clearBtn = document.getElementById("clearSubjectSearchBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        searchInput.value = "";
        renderMaterials();
      });
    }

    if (!filtered.length) {
      resultsContainer.innerHTML = `
        <div class="empty-state">
          <h3>Materi tidak ditemukan</h3>
          <p>${
            query
              ? `Tidak ada materi ${escapeHtml(subject.name)} yang cocok dengan kata kunci "${escapeHtml(searchQuery)}".`
              : `Belum ada materi yang tersedia untuk ${escapeHtml(subject.name)} jenjang ${escapeHtml(subject.level)}.`
          }</p>
          ${
            query
              ? '<button type="button" id="emptyResetBtn" class="action-btn action-btn-primary">Tampilkan Semua Materi Mapel Ini</button>'
              : `<a href="kategori.html?jenjang=${encodeURIComponent(subject.level)}" class="action-btn action-btn-primary">Pilih Mata Pelajaran Lain</a>`
          }
        </div>
      `;

      const emptyResetBtn = document.getElementById("emptyResetBtn");
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener("click", () => {
          searchQuery = "";
          searchInput.value = "";
          renderMaterials();
        });
      }
      return;
    }

    resultsContainer.innerHTML = `
      <div class="material-list" id="materialList">
        ${filtered
          .map((mat) => {
            const detailUrl = `detail-materi.html?id=${encodeURIComponent(mat.id)}&jenjang=${encodeURIComponent(mat.jenjang)}&mapel=${encodeURIComponent(mat.mapelId)}`;
            return `
              <a class="material-card" href="${detailUrl}">
                <span class="material-icon" aria-hidden="true">${ICONS[mat.icon] || ICONS.book}</span>
                <span class="material-info">
                  <strong>${escapeHtml(mat.title)}</strong>
                  <span class="material-meta">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m2 8 10-5 10 5-10 5L2 8Z" />
                      <path d="M6 10.2v5.1c3.7 2.5 8.3 2.5 12 0v-5.1M22 8v6" />
                    </svg>
                    ${escapeHtml(mat.mapel)} <i>•</i> ${escapeHtml(mat.jenjang)}
                  </span>
                </span>
                <span class="material-cta">Buka Materi &rarr;</span>
              </a>
            `;
          })
          .join("")}
      </div>
    `;
  }

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderMaterials();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchQuery = searchInput.value;
    renderMaterials();
  });

  renderMaterials();
});
