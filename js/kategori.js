document.addEventListener("DOMContentLoaded", () => {
  const ICONS = {
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    math: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="4" x2="6" y2="10"/><line x1="3" y1="7" x2="9" y2="7"/><line x1="15" y1="7" x2="21" y2="7"/><line x1="4" y1="15" x2="9" y2="20"/><line x1="9" y1="15" x2="4" y2="20"/><line x1="15" y1="17.5" x2="21" y2="17.5"/><circle cx="18" cy="14.5" r="0.8" fill="currentColor"/><circle cx="18" cy="20.5" r="0.8" fill="currentColor"/></svg>',
    flask:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.5L4.5 18A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-3L14 8.5V3"/><path d="M7.5 15h9"/><path d="M19 6l.8 1.6L21.5 8l-1.7.4L19 10l-.8-1.6L16.5 8l1.7-.4z" fill="currentColor" stroke="none"/></svg>',
    pancasila:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V11"/><path d="M9.5 21V11"/><path d="M14.5 21V11"/><path d="M19 21V11"/><path d="M4 11h16l-8-4-8 4z"/><path d="M12 7V3h4l-1 1.5L16 6h-4"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/></svg>',
    eng: '<svg viewBox="0 0 36 24" fill="none"><text x="18" y="16" text-anchor="middle" fill="currentColor" font-family="Poppins, sans-serif" font-weight="700" font-size="13" letter-spacing="0.5">ENG</text></svg>',
    monitor:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/><line x1="5" y1="9" x2="9" y2="9"/><line x1="5" y1="13" x2="9" y2="13"/><line x1="15" y1="9" x2="19" y2="9"/><line x1="15" y1="13" x2="19" y2="13"/></svg>',
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/></svg>',
    dna: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 3c0 6 10 6 10 12s-10 6-10 6"/><path d="M17 3c0 6-10 6-10 12s10 6 10 6"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="15" y2="14"/><line x1="8" y1="18" x2="16" y2="18"/></svg>',
    wrench:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
  };

  const LEVELS = {
    SMP: {
      id: "SMP",
      label: "SMP",
      gradeRange: "Kelas 7 – 9",
      description:
        "Silahkan pilih mata pelajaran untuk melihat materi dan pertanyaan seputar jenjang SMP",
    },
    "SMA/K": {
      id: "SMA/K",
      label: "SMA/K",
      gradeRange: "Kelas 10 - 12",
      description:
        "Silahkan pilih mata pelajaran untuk melihat materi dan pertanyaan seputar jenjang SMA/K",
    },
  };

  const SMP_SUBJECTS = [
    { id: "smp-matematika", name: "Matematika", title: "MATEMATIKA", icon: "math", level: "SMP" },
    { id: "smp-ipa", name: "IPA", title: "IPA", icon: "flask", level: "SMP" },
    {
      id: "smp-pancasila",
      name: "Pendidikan Pancasila",
      title: "PENDIDIKAN PANCASILA",
      icon: "pancasila",
      level: "SMP",
    },
    { id: "smp-ips", name: "IPS", title: "IPS", icon: "globe", level: "SMP" },
    { id: "smp-inggris", name: "Bahasa Inggris", title: "BAHASA INGGRIS", icon: "eng", level: "SMP" },
    { id: "smp-informatika", name: "Informatika", title: "INFORMATIKA", icon: "monitor", level: "SMP" },
    { id: "smp-indonesia", name: "Bahasa Indonesia", title: "BAHASA INDONESIA", icon: "book", level: "SMP" },
  ];

  const KEJURUAN_LIST = [
    { id: "smk-rpl", name: "Rekayasa Perangkat Lunak" },
    { id: "smk-tkj", name: "Teknik Multimedia Jaringan" },
    { id: "smk-dkv", name: "Desain Komunikasi Visual" },
    { id: "smk-sija", name: "Sistem Informasi Jaringan Aplikasi" },
    { id: "smk-elektro", name: "Teknik Elektro" },
    { id: "smk-mesin", name: "Teknik Mesin" },
    { id: "smk-tkr", name: "Teknik Kendaraan Ringan" },
    { id: "smk-industri", name: "Teknik Industri" },
    { id: "smk-akuntansi", name: "Akuntansi" },
    { id: "smk-perkantoran", name: "Administrasi Perkantoran" },
    { id: "smk-bisnis", name: "Manajemen Bisnis" },
    { id: "smk-tataboga", name: "Tata Boga" },
    { id: "smk-perhotelan", name: "Perhotelan" },
    { id: "smk-pariwisata", name: "Pariwisata" },
    { id: "smk-keperawatan", name: "Keperawatan" },
    { id: "smk-farmasi", name: "Farmasi" },
    { id: "smk-analiskimia", name: "Analisis Kimia" },
    { id: "smk-senimusik", name: "Seni Musik" },
    { id: "smk-broadcasting", name: "Broadcasting" },
    { id: "smk-animasi", name: "Animasi" },
    { id: "smk-tatabusana", name: "Tata Busana" },
    { id: "smk-tatarias", name: "Tata Rias" },
    { id: "smk-konstruksi", name: "Teknik Kontruksi Pembangunan" },
    { id: "smk-dpib", name: "Desain Pemodelan dan Informasi Bangunan" },
  ];

  const SMAK_SUBJECTS = [
    { id: "sma-fisika", name: "Fisika", title: "FISIKA", icon: "atom", level: "SMA/K" },
    { id: "sma-kimia", name: "Kimia", title: "KIMIA", icon: "flask", level: "SMA/K" },
    {
      id: "sma-kejuruan",
      name: "Mata Pelajaran Kejuruan",
      title: "MATA PELAJARAN KEJURUAN",
      icon: "wrench",
      level: "SMA/K",
      isDropdown: true,
    },
    { id: "sma-sejarah", name: "Sejarah", title: "SEJARAH", icon: "globe", level: "SMA/K" },
    { id: "sma-inggris", name: "Bahasa Inggris", title: "BAHASA INGGRIS", icon: "eng", level: "SMA/K" },
    { id: "sma-informatika", name: "Informatika", title: "INFORMATIKA", icon: "monitor", level: "SMA/K" },
    { id: "sma-biologi", name: "Biologi", title: "BIOLOGI", icon: "dna", level: "SMA/K" },
  ];

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const app = document.getElementById("kategoriApp");
  if (!app) return;

  const params = new URLSearchParams(window.location.search);
  const rawLevel = params.get("jenjang");
  const level =
    rawLevel === "SMA/K" || rawLevel === "SMA/SMK" ? "SMA/K" : "SMP";
  const levelInfo = LEVELS[level];
  const subjects = level === "SMA/K" ? SMAK_SUBJECTS : SMP_SUBJECTS;

  document.title = `Kategori ${levelInfo.label} | EduConnect`;

  let kejuruanOpen = level === "SMA/K" && params.get("kejuruan") === "open";
  let kejuruanFilter = "";

  function render() {
    const filteredKejuruan = KEJURUAN_LIST.filter((item) =>
      item.name.toLowerCase().includes(kejuruanFilter.trim().toLowerCase()),
    );

    app.innerHTML = `
      <nav class="materi-breadcrumb" aria-label="Breadcrumb">
        <a href="materi.html" class="breadcrumb-back" aria-label="Kembali ke Pilihan Tingkat Sekolah">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"/>
            <polyline points="12 19 5 12 12 5"/>
          </svg>
        </a>
        <a href="materi.html" class="breadcrumb-link">Materi &amp; Pertanyaan</a>
        <span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
        <span class="breadcrumb-current">${escapeHtml(levelInfo.label)}</span>
      </nav>

      <section class="category-hero">
        <div class="level-summary-card">
          <span class="summary-icon-box" aria-hidden="true">${ICONS.cap}</span>
          <div>
            <h2 class="summary-title">${escapeHtml(levelInfo.label)}</h2>
            <p class="summary-subtitle">${escapeHtml(levelInfo.gradeRange)}</p>
          </div>
        </div>

        <div class="category-intro">
          <h1>Pilih Kategori Pelajaran</h1>
          <p>${escapeHtml(levelInfo.description)}</p>
        </div>
      </section>

      <section class="subject-grid" aria-label="Daftar Kategori Mata Pelajaran">
        ${subjects
          .map((subj) => {
            if (subj.isDropdown) {
              return `
                <div class="subject-card-wrapper" id="kejuruanWrapper">
                  <div class="subject-card ${kejuruanOpen ? "is-open" : ""}">
                    <span class="subject-icon-box" aria-hidden="true">${ICONS[subj.icon]}</span>
                    <div class="subject-card-body">
                      <h3 class="subject-card-title">${escapeHtml(subj.title)}</h3>
                      <button
                        type="button"
                        id="kejuruanToggleBtn"
                        class="subject-btn kejuruan-trigger"
                        aria-expanded="${kejuruanOpen ? "true" : "false"}"
                        aria-controls="kejuruanDropdown"
                      >
                        <span>Pilih</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  <div id="kejuruanDropdown" class="kejuruan-dropdown" role="region" aria-label="Daftar Mata Pelajaran Kejuruan" ${kejuruanOpen ? "" : "hidden"}>
                    <div class="kejuruan-search-wrap">
                      <input
                        type="search"
                        id="kejuruanFilterInput"
                        class="kejuruan-filter-input"
                        placeholder="Cari jurusan kejuruan..."
                        value="${escapeHtml(kejuruanFilter)}"
                        aria-label="Filter mata pelajaran kejuruan"
                      />
                    </div>
                    <ul class="kejuruan-scroll-list" role="listbox" aria-label="Pilihan Mata Pelajaran Kejuruan">
                      ${
                        filteredKejuruan.length
                          ? filteredKejuruan
                              .map(
                                (item, idx) => `
                                <li>
                                  <a
                                    href="pertanyaan.html?jenjang=SMA%2FK&mapel=${encodeURIComponent(item.id)}"
                                    class="kejuruan-option ${idx === 0 && !kejuruanFilter ? "is-highlighted" : ""}"
                                    role="option"
                                  >
                                    <span>${escapeHtml(item.name)}</span>
                                  </a>
                                </li>
                              `,
                              )
                              .join("")
                          : '<li class="kejuruan-empty">Jurusan tidak ditemukan.</li>'
                      }
                    </ul>
                  </div>
                </div>
              `;
            }

            return `
              <div class="subject-card-wrapper">
                <div class="subject-card">
                  <span class="subject-icon-box" aria-hidden="true">${ICONS[subj.icon]}</span>
                  <div class="subject-card-body">
                    <h3 class="subject-card-title">${escapeHtml(subj.title)}</h3>
                    <a
                      href="pertanyaan.html?jenjang=${encodeURIComponent(subj.level)}&mapel=${encodeURIComponent(subj.id)}"
                      class="subject-btn"
                    >Pilih</a>
                  </div>
                </div>
              </div>
            `;
          })
          .join("")}
      </section>
    `;

    const toggleBtn = document.getElementById("kejuruanToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        kejuruanOpen = !kejuruanOpen;
        kejuruanFilter = "";
        render();
        if (kejuruanOpen) {
          const filterInput = document.getElementById("kejuruanFilterInput");
          if (filterInput) filterInput.focus();
        }
      });
    }

    const filterInput = document.getElementById("kejuruanFilterInput");
    if (filterInput) {
      filterInput.addEventListener("input", (event) => {
        kejuruanFilter = event.target.value;
        const listEl = document.querySelector(".kejuruan-scroll-list");
        if (!listEl) return;
        const filtered = KEJURUAN_LIST.filter((item) =>
          item.name.toLowerCase().includes(kejuruanFilter.trim().toLowerCase()),
        );
        listEl.innerHTML = filtered.length
          ? filtered
              .map(
                (item, idx) => `
                <li>
                  <a
                    href="pertanyaan.html?jenjang=SMA%2FK&mapel=${encodeURIComponent(item.id)}"
                    class="kejuruan-option ${idx === 0 && !kejuruanFilter ? "is-highlighted" : ""}"
                    role="option"
                  >
                    <span>${escapeHtml(item.name)}</span>
                  </a>
                </li>
              `,
              )
              .join("")
          : '<li class="kejuruan-empty">Jurusan tidak ditemukan.</li>';
      });
    }
  }

  document.addEventListener("click", (event) => {
    if (kejuruanOpen && !event.target.closest("#kejuruanWrapper")) {
      kejuruanOpen = false;
      render();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && kejuruanOpen) {
      kejuruanOpen = false;
      render();
    }
  });

  render();
});
