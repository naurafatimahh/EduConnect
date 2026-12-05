document.addEventListener("DOMContentLoaded", () => {
  const PAGE_SIZE = 6;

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
  ].map((item) => ({
    ...item,
    title: item.name,
    icon: "globe",
    level: "SMA/K",
    isKejuruan: true,
  }));

  const SMAK_SUBJECTS = [
    { id: "sma-fisika", name: "Fisika", title: "FISIKA", icon: "atom", level: "SMA/K" },
    { id: "sma-kimia", name: "Kimia", title: "KIMIA", icon: "flask", level: "SMA/K" },
    { id: "sma-sejarah", name: "Sejarah", title: "SEJARAH", icon: "globe", level: "SMA/K" },
    { id: "sma-inggris", name: "Bahasa Inggris", title: "BAHASA INGGRIS", icon: "eng", level: "SMA/K" },
    { id: "sma-informatika", name: "Informatika", title: "INFORMATIKA", icon: "monitor", level: "SMA/K" },
    { id: "sma-biologi", name: "Biologi", title: "BIOLOGI", icon: "dna", level: "SMA/K" },
  ];

  // Materi pembelajaran yang sebelumnya ada di materi.html (termasuk Integral Tentu -> detail-materi.html)
  const MATERIALS = [
    {
      title: "Integral Tentu: Cara Menghitung dan Contohnya",
      subject: "Matematika",
      levelLabel: "SMA",
      href: "detail-materi.html",
      subjectIds: ["smp-matematika"],
      iconSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 11v17M13.5 19.5h17M43 18h13M43 46h13M17 41l16 16M33 41 17 57M47.5 37v18M39 46h17"/></svg>',
    },
    {
      title: "Reaksi Redoks: Pengertian dan Penerapannya",
      subject: "Kimia",
      levelLabel: "SMA",
      href: "",
      subjectIds: ["sma-kimia"],
      iconSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 9h20M27 9v20L11 54c-1.7 3 0 5 3 5h36c3 0 5-2 3-5L37 29V9M20 43h24M43 49l4-8 4 8 8 4-8 4-4 8-4-8-8-4 8-4Z"/></svg>',
    },
    {
      title: "Dinamika Wawasan Nusantara",
      subject: "Kewarganegaraan",
      levelLabel: "SMK",
      href: "",
      subjectIds: ["smp-pancasila"],
      iconSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><path d="M14 16c5-3 10-2 12 2 2 4-1 7-4 9-3 2-8 1-10 6M26 6c7 3 11 7 10 12-1 4-5 5-8 8-2 2-2 7 2 9 3 2 6 1 8 4 2 3-1 8 2 12M51 17c-4 1-7 4-8 8-1 4 2 7 6 7M49 47c-3 1-5 3-7 7"/></svg>',
    },
    {
      title: "Struktur Data: Stack dan Queue",
      subject: "Pemrograman",
      levelLabel: "SMK",
      href: "",
      subjectIds: ["smk-rpl", "sma-informatika", "smp-informatika"],
      iconSvg:
        '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="12" width="46" height="34" rx="5"/><path d="M3 54h58"/></svg>',
    },
  ];

  const SEED_QUESTIONS = [
    {
      title: "Bagaimana cara menentukan nilai x dari persamaan 3x + 5 = 20?",
      body: "Saya masih bingung langkah memindahkan konstanta ke ruas kanan pada persamaan linear satu variabel.",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Naura Fatimah",
      initials: "NP",
      timeAgo: "5 menit lalu",
      createdAt: 1764000000000 - 5 * 60000,
      answerCount: 2,
      hasBest: true,
    },
    {
      title: "Bagaimana cara menentukan gradien dari persamaan garis y = 2x + 4?",
      body: "Di kelas 8 kami belajar persamaan garis lurus. Bagaimana cara membaca gradien (m) dari bentuk y = 2x + 4?",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Dwi Aliyah",
      initials: "DA",
      timeAgo: "20 menit lalu",
      createdAt: 1764000000000 - 20 * 60000,
      answerCount: 10,
      hasBest: true,
    },
    {
      title: "Berapakah hasil dari ⅔ + ¾?",
      body: "Bagaimana cara menyamakan penyebut untuk penjumlahan pecahan biasa ⅔ + ¾ agar hasilnya paling sederhana?",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Karina Chika",
      initials: "KC",
      timeAgo: "5 menit lalu",
      createdAt: 1764000000000 - 25 * 60000,
      answerCount: 7,
      hasBest: true,
    },
    {
      title: "Berapakah hasil dari 5 kuadrat?",
      body: "Apakah 5 kuadrat artinya 5 × 2 atau 5 × 5? Mohon penjelasannya ya teman-teman.",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Sekar Lintang",
      initials: "SL",
      timeAgo: "20 menit lalu",
      createdAt: 1764000000000 - 30 * 60000,
      answerCount: 0,
      hasBest: false,
    },
    {
      title: "Bagaimana cara menghitung luas segitiga jika diketahui alas 12 cm dan tinggi 8 cm?",
      body: "Saya lupa rumus luas segitiga. Jika alasnya 12 cm dan tingginya 8 cm, berapa luasnya?",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Salwa Dinia",
      initials: "SD",
      timeAgo: "5 menit lalu",
      createdAt: 1764000000000 - 35 * 60000,
      answerCount: 2,
      hasBest: true,
    },
    {
      title: "Apa perbedaan antara FPB dan KPK? Bagaimana cara menentukannya?",
      body: "Saat mengerjakan soal cerita, saya sering tertukar kapan harus memakai FPB dan kapan memakai KPK.",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Safia Rahmania",
      initials: "SR",
      timeAgo: "20 menit lalu",
      createdAt: 1764000000000 - 40 * 60000,
      answerCount: 11,
      hasBest: true,
    },
    {
      title: "Bagaimana rumus teorema Pythagoras untuk mencari sisi miring segitiga siku-siku?",
      body: "Jika sisi tegak 6 cm dan sisi alas 8 cm, berapa panjang sisi miringnya?",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Bagas Prakoso",
      initials: "BP",
      timeAgo: "1 jam lalu",
      createdAt: 1764000000000 - 60 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana cara menghitung keliling lingkaran dengan jari-jari 14 cm?",
      body: "Apakah nilai phi (π) yang lebih mudah digunakan adalah 22/7 atau 3,14 untuk jari-jari 14 cm?",
      level: "SMP",
      subjectId: "smp-matematika",
      subjectName: "Matematika",
      author: "Tiara Kusuma",
      initials: "TK",
      timeAgo: "2 jam lalu",
      createdAt: 1764000000000 - 120 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Sebutkan dan jelaskan secara singkat tahapan-tahapan dalam Software Development Life Cycle (SDLC)?",
      body: "Untuk tugas dasar PPLG/RPL kelas 10, apa saja urutan tahapan SDLC dari awal perencanaan sampai pemeliharaan?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Naura Fatimah",
      initials: "NP",
      timeAgo: "5 menit lalu",
      createdAt: 1764000000000 - 6 * 60000,
      answerCount: 2,
      hasBest: true,
    },
    {
      title: "Apa fungsi tag <h1> dan <p>?",
      body: "Dalam HTML5, kapan kita sebaiknya memakai tag <h1> dibandingkan <p>?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Dwi Aliyah",
      initials: "DA",
      timeAgo: "20 menit lalu",
      createdAt: 1764000000000 - 18 * 60000,
      answerCount: 10,
      hasBest: true,
    },
    {
      title: "Apa fungsi perintah SQL ini SELECT * FROM siswa;?",
      body: "Saya baru belajar basis data MySQL. Apa arti tanda bintang (*) pada query SELECT * FROM siswa;?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Karina Chika",
      initials: "KC",
      timeAgo: "5 menit lalu",
      createdAt: 1764000000000 - 22 * 60000,
      answerCount: 7,
      hasBest: true,
    },
    {
      title: "Apa perbedaan antara framework dan library dalam pemrograman web?",
      body: "Mengapa React sering disebut library sedangkan Laravel disebut framework?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Sekar Lintang",
      initials: "SL",
      timeAgo: "20 menit lalu",
      createdAt: 1764000000000 - 28 * 60000,
      answerCount: 0,
      hasBest: false,
    },
    {
      title: "Jelaskan perbedaan antara frontend dan backend dalam pengembangan aplikasi berbasis web!",
      body: "Bahasa pemrograman dan teknologi apa saja yang biasanya dipakai di sisi frontend dan backend?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Salwa Dinia",
      initials: "SD",
      timeAgo: "5 menit lalu",
      createdAt: 1764000000000 - 33 * 60000,
      answerCount: 2,
      hasBest: true,
    },
    {
      title: "Mengapa tools seperti Git banyak digunakan dalam pengembangan perangkat lunak?",
      body: "Apa keuntungan menggunakan Git dan GitHub saat mengerjakan proyek kelompok di sekolah?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Safia Rahmania",
      initials: "SR",
      timeAgo: "20 menit lalu",
      createdAt: 1764000000000 - 44 * 60000,
      answerCount: 11,
      hasBest: true,
    },
    {
      title: "Bagaimana cara kerja Flexbox CSS untuk memusatkan elemen secara horizontal dan vertikal?",
      body: "Properti apa yang harus diberikan pada container flex?",
      level: "SMA/K",
      subjectId: "smk-rpl",
      subjectName: "Rekayasa Perangkat Lunak",
      author: "Ilham Pratama",
      initials: "IP",
      timeAgo: "1 jam lalu",
      createdAt: 1764000000000 - 70 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa perbedaan antara sel hewan dan sel tumbuhan?",
      body: "Organel apa saja yang hanya dimiliki oleh sel tumbuhan tetapi tidak ada pada sel hewan?",
      level: "SMP",
      subjectId: "smp-ipa",
      subjectName: "IPA",
      author: "Rani Kartika",
      initials: "RK",
      timeAgo: "15 menit lalu",
      createdAt: 1764000000000 - 15 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana bunyi Hukum Newton I dan contohnya dalam kehidupan sehari-hari?",
      body: "Mengapa tubuh kita terdorong ke depan saat bus mengerem mendadak?",
      level: "SMP",
      subjectId: "smp-ipa",
      subjectName: "IPA",
      author: "Yusuf Hadi",
      initials: "YH",
      timeAgo: "1 jam lalu",
      createdAt: 1764000000000 - 65 * 60000,
      answerCount: 1,
      hasBest: false,
    },
    {
      title: "Apa makna nilai persatuan pada sila ketiga Pancasila di lingkungan sekolah?",
      body: "Berikan contoh penerapan sila Persatuan Indonesia dalam kegiatan belajar kelompok.",
      level: "SMP",
      subjectId: "smp-pancasila",
      subjectName: "Pendidikan Pancasila",
      author: "Dewi Anggraini",
      initials: "DA",
      timeAgo: "30 menit lalu",
      createdAt: 1764000000000 - 30 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa perbedaan letak geografis dan letak astronomis Indonesia?",
      body: "Sering tertukar antara batas samudra/benua dengan garis lintang dan garis bujur.",
      level: "SMP",
      subjectId: "smp-ips",
      subjectName: "IPS",
      author: "Kevin Aditya",
      initials: "KA",
      timeAgo: "40 menit lalu",
      createdAt: 1764000000000 - 40 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Kapan kita menggunakan Simple Present Tense dan Simple Past Tense?",
      body: "Tolong beri contoh kalimat positif dan negatif untuk keduanya agar mudah dibedakan.",
      level: "SMP",
      subjectId: "smp-inggris",
      subjectName: "Bahasa Inggris",
      author: "Clarissa Aurel",
      initials: "CA",
      timeAgo: "25 menit lalu",
      createdAt: 1764000000000 - 25 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa perbedaan perangkat keras (hardware) dan perangkat lunak (software)?",
      body: "Berikan masing-masing 3 contoh yang sering kita pakai di laboratorium komputer sekolah.",
      level: "SMP",
      subjectId: "smp-informatika",
      subjectName: "Informatika",
      author: "Rafi Akbar",
      initials: "RA",
      timeAgo: "50 menit lalu",
      createdAt: 1764000000000 - 50 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa perbedaan teks deskripsi dan teks prosedur dalam Bahasa Indonesia?",
      body: "Bagaimana ciri kebahasaan yang paling mudah dikenali dari kedua teks tersebut?",
      level: "SMP",
      subjectId: "smp-indonesia",
      subjectName: "Bahasa Indonesia",
      author: "Citra Lestari",
      initials: "CL",
      timeAgo: "35 menit lalu",
      createdAt: 1764000000000 - 35 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana cara membedakan Gerak Lurus Beraturan (GLB) dan Gerak Lurus Berubah Beraturan (GLBB)?",
      body: "Apa perbedaan grafik kecepatan terhadap waktu (v-t) antara GLB dan GLBB?",
      level: "SMA/K",
      subjectId: "sma-fisika",
      subjectName: "Fisika",
      author: "Aldi Firmansyah",
      initials: "AF",
      timeAgo: "12 menit lalu",
      createdAt: 1764000000000 - 12 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana cara menentukan konfigurasi elektron menurut aturan Aufbau?",
      body: "Contohnya untuk atom Natrium dengan nomor atom 11, urutannya seperti apa?",
      level: "SMA/K",
      subjectId: "sma-kimia",
      subjectName: "Kimia",
      author: "Vina Permata",
      initials: "VP",
      timeAgo: "28 menit lalu",
      createdAt: 1764000000000 - 28 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa latar belakang peristiwa Rengasdengklok menjelang Proklamasi 17 Agustus 1945?",
      body: "Mengapa golongan muda membawa Soekarno dan Hatta ke Rengasdengklok pada 16 Agustus 1945?",
      level: "SMA/K",
      subjectId: "sma-sejarah",
      subjectName: "Sejarah",
      author: "Gita Savitri",
      initials: "GS",
      timeAgo: "45 menit lalu",
      createdAt: 1764000000000 - 45 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana struktur teks Analytical Exposition dan bedanya dengan Hortatory Exposition?",
      body: "Sering muncul di soal ujian Bahasa Inggris SMA kelas 11, apa perbedaan pada bagian penutupnya?",
      level: "SMA/K",
      subjectId: "sma-inggris",
      subjectName: "Bahasa Inggris",
      author: "Michelle Tan",
      initials: "MT",
      timeAgo: "32 menit lalu",
      createdAt: 1764000000000 - 32 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana perbandingan kompleksitas waktu Linear Search dan Binary Search?",
      body: "Mengapa data harus terurut terlebih dahulu sebelum memakai Binary Search?",
      level: "SMA/K",
      subjectId: "sma-informatika",
      subjectName: "Informatika",
      author: "Reza Pahlevi",
      initials: "RP",
      timeAgo: "55 menit lalu",
      createdAt: 1764000000000 - 55 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa saja fase pembelahan sel secara Mitosis dan hasil akhirnya?",
      body: "Bagaimana cara mudah menghafal urutan fase Mitosis beserta ciri khas kromosom di tiap fase?",
      level: "SMA/K",
      subjectId: "sma-biologi",
      subjectName: "Biologi",
      author: "Salsa Nabila",
      initials: "SN",
      timeAgo: "1 jam lalu",
      createdAt: 1764000000000 - 62 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa fungsi subnet mask 255.255.255.0 (/24) dalam konfigurasi jaringan IPv4?",
      body: "Berapa jumlah host maksimal yang bisa dipakai dalam satu subnet /24?",
      level: "SMA/K",
      subjectId: "smk-tkj",
      subjectName: "Teknik Multimedia Jaringan",
      author: "Fikri Hidayat",
      initials: "FH",
      timeAgo: "19 menit lalu",
      createdAt: 1764000000000 - 19 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Apa perbedaan mode warna RGB dan CMYK dalam desain grafis?",
      body: "Mengapa desain poster untuk dicetak sebaiknya diatur ke CMYK sejak awal?",
      level: "SMA/K",
      subjectId: "smk-dkv",
      subjectName: "Desain Komunikasi Visual",
      author: "Nabila Anindya",
      initials: "NA",
      timeAgo: "24 menit lalu",
      createdAt: 1764000000000 - 24 * 60000,
      answerCount: 1,
      hasBest: true,
    },
    {
      title: "Bagaimana persamaan dasar akuntansi dan contoh pencatatan setoran modal awal?",
      body: "Jika pemilik menyetor uang tunai Rp10.000.000 ke perusahaan, akun apa yang bertambah?",
      level: "SMA/K",
      subjectId: "smk-akuntansi",
      subjectName: "Akuntansi",
      author: "Intan Maharani",
      initials: "IM",
      timeAgo: "38 menit lalu",
      createdAt: 1764000000000 - 38 * 60000,
      answerCount: 1,
      hasBest: true,
    },
  ];

  const KEJURUAN_STARTER_TOPICS = {
    "smk-sija": "Konsep infrastruktur cloud IaaS, PaaS, dan SaaS pada layanan aplikasi",
    "smk-elektro": "Cara menghitung hambatan total pada rangkaian seri dan paralel resistor",
    "smk-mesin": "Perbedaan proses pembubutan rata dan bubut tirus pada mesin bubut konvensional",
    "smk-tkr": "Fungsi sistem pendingin radiator dan thermostat pada mesin kendaraan ringan",
    "smk-industri": "Penerapan metode 5R (Ringkas, Rapi, Resik, Rawat, Rajin) di area produksi",
    "smk-perkantoran": "Tata cara pengarsipan surat masuk dan surat keluar sistem abjad",
    "smk-bisnis": "Analisis SWOT untuk menentukan strategi pemasaran produk ritel",
    "smk-tataboga": "Perbedaan teknik memasak blanching, simmering, dan poaching di dapur",
    "smk-perhotelan": "Standar prosedur check-in tamu pada bagian Front Office hotel",
    "smk-pariwisata": "Penyusunan itinerary wisata edukasi satu hari untuk rombongan pelajar",
    "smk-keperawatan": "Prosedur pengukuran tanda-tanda vital (tekanan darah, nadi, suhu, pernapasan)",
    "smk-farmasi": "Perbedaan obat bebas, obat bebas terbatas, dan obat keras berdasarkan penandaan",
    "smk-analiskimia": "Prinsip kerja titrasi asam-basa menggunakan indikator fenolftalein",
    "smk-senimusik": "Perbedaan tangga nada mayor dan minor harmonis dalam teori musik",
    "smk-broadcasting": "Komposisi pengambilan gambar Long Shot, Medium Shot, dan Close Up",
    "smk-animasi": "Penerapan prinsip animasi Squash and Stretch agar gerakan lebih hidup",
    "smk-tatabusana": "Langkah mengambil ukuran lingkar badan dan panjang punggung untuk pola dasar",
    "smk-tatarias": "Analisis bentuk wajah untuk menentukan teknik shading dan highlight rias",
    "smk-konstruksi": "Perbandingan campuran beton K-225 dan fungsi tulangan besi pada balok",
    "smk-dpib": "Standar ketebalan garis pada gambar kerja denah dan potongan bangunan di AutoCAD",
  };

  Object.entries(KEJURUAN_STARTER_TOPICS).forEach(([subjectId, topic], idx) => {
    const subjectObj = KEJURUAN_LIST.find((s) => s.id === subjectId);
    if (!subjectObj) return;
    SEED_QUESTIONS.push({
      title: `Bagaimana penjelasan dan penerapan ${topic}?`,
      body: `Halo teman-teman jurusan ${subjectObj.name}, saya sedang mempelajari topik tentang ${topic}. Bisa bantu jelaskan poin-poin penting yang perlu diperhatikan saat praktik?`,
      level: "SMA/K",
      subjectId,
      subjectName: subjectObj.name,
      author: "Siswa Kejuruan",
      initials: "SK",
      timeAgo: `${12 + idx} menit lalu`,
      createdAt: 1764000000000 - (80 + idx) * 60000,
      answerCount: 1,
      hasBest: true,
    });
  });

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = String(name || "User")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return "EC";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function formatAgo(ms) {
    const min = Math.floor((Date.now() - ms) / 60000);
    if (min < 1) return "baru saja";
    if (min < 60) return `${min} menit lalu`;
    if (min < 1440) return `${Math.floor(min / 60)} jam lalu`;
    return `${Math.floor(min / 1440)} hari lalu`;
  }

  function findSubjectById(subjectId) {
    return (
      SMP_SUBJECTS.find((s) => s.id === subjectId) ||
      SMAK_SUBJECTS.find((s) => s.id === subjectId) ||
      KEJURUAN_LIST.find((s) => s.id === subjectId) ||
      null
    );
  }

  function normalizeLevel(lvl) {
    if (lvl === "SMA/SMK" || lvl === "SMA/K") return "SMA/K";
    return "SMP";
  }

  function matchesSavedSubject(savedSubject, targetSubject) {
    const a = String(savedSubject || "").trim().toLowerCase();
    const b = String(targetSubject.name || "").trim().toLowerCase();
    if (a === b) return true;
    if (a === "ppkn" && targetSubject.id === "smp-pancasila") return true;
    if (a === "kewarganegaraan" && targetSubject.id === "smp-pancasila") return true;
    if (
      a === "pemrograman" &&
      (targetSubject.id === "smk-rpl" ||
        targetSubject.id === "sma-informatika" ||
        targetSubject.id === "smp-informatika")
    ) {
      return true;
    }
    return false;
  }

  // Baca pertanyaan buatan pengguna dari kunci localStorage yang sama dengan ajukan-pertanyaan.js & question-detail.js
  function loadLocalQuestions() {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem("educonnectQuestions") || "[]");
    } catch (e) {
      saved = [];
    }
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((q) => q && q.title && q.time)
      .map((q) => ({
        title: q.title,
        body: q.body || "",
        level: normalizeLevel(q.level),
        rawLevel: q.level || "SMP",
        subjectName: q.subject || "Umum",
        author: q.author || "Pengguna",
        initials: getInitials(q.author),
        timeAgo: formatAgo(q.time),
        createdAt: Number(q.time) || Date.now(),
        answerCount: 0,
        hasBest: false,
        detailHref: `question-detail.html?id=${encodeURIComponent(q.time)}`,
      }));
  }

  const app = document.getElementById("pertanyaanApp");
  if (!app) return;

  const params = new URLSearchParams(window.location.search);
  const mapelParam = params.get("mapel");
  const jenjangParam = params.get("jenjang");
  const matchedSubject = mapelParam ? findSubjectById(mapelParam) : null;
  const fallbackLevel = jenjangParam ? normalizeLevel(jenjangParam) : "SMP";
  const subject =
    matchedSubject ||
    (fallbackLevel === "SMA/K" ? SMAK_SUBJECTS[0] : SMP_SUBJECTS[0]);
  const isAllSubjectsMode = !mapelParam && Boolean(params.get("q"));

  let searchQuery = params.get("q") || "";
  let currentPage = 1;
  let showAllMaterials = isAllSubjectsMode;

  document.title = isAllSubjectsMode
    ? "Daftar Materi & Pertanyaan | EduConnect"
    : `${subject.name} (${subject.level}) | EduConnect`;

  function renderPagination(totalItems) {
    if (totalItems === 0) return "";
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(`
        <button
          type="button"
          class="page-btn ${i === currentPage ? "active" : ""}"
          data-page="${i}"
          aria-label="Halaman ${i}"
          ${i === currentPage ? 'aria-current="page"' : ""}
        >${i}</button>
      `);
    }
    return `
      <nav class="pagination" aria-label="Navigasi halaman">
        <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage <= 1 ? "disabled" : ""} aria-label="Halaman sebelumnya">&lt;</button>
        ${pages.join("")}
        <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage >= totalPages ? "disabled" : ""} aria-label="Halaman berikutnya">&gt;</button>
      </nav>
    `;
  }

  function render() {
    const query = searchQuery.trim().toLowerCase();
    const localQuestions = loadLocalQuestions()
      .filter((q) => {
        if (isAllSubjectsMode) return true;
        return (
          q.level === subject.level && matchesSavedSubject(q.subjectName, subject)
        );
      })
      .map((q) => ({ ...q, subjectId: subject.id }));

    const seedMatching = SEED_QUESTIONS.filter((q) =>
      isAllSubjectsMode ? true : q.subjectId === subject.id,
    ).map((q) => ({
      ...q,
      detailHref: "question-detail.html",
    }));

    const matchingQuestions = [...localQuestions, ...seedMatching]
      .filter((q) => {
        if (!query) return true;
        return (
          q.title.toLowerCase().includes(query) ||
          q.body.toLowerCase().includes(query) ||
          q.author.toLowerCase().includes(query) ||
          q.subjectName.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => b.createdAt - a.createdAt);

    const totalPages = Math.max(1, Math.ceil(matchingQuestions.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    const paginated = matchingQuestions.slice(startIndex, startIndex + PAGE_SIZE);

    const filteredMaterials = MATERIALS.filter((mat) => {
      const subjectMatch = showAllMaterials || mat.subjectIds.includes(subject.id);
      if (!subjectMatch) return false;
      if (!query) return true;
      return (
        mat.title.toLowerCase().includes(query) ||
        mat.subject.toLowerCase().includes(query) ||
        mat.levelLabel.toLowerCase().includes(query)
      );
    });

    const askHref = "ajukan-pertanyaan.html";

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
          subject.isKejuruan && !isAllSubjectsMode
            ? `<span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
               <a href="kategori.html?jenjang=SMA%2FK&kejuruan=open" class="breadcrumb-link">Mata Pelajaran Kejuruan</a>`
            : ""
        }
        <span class="breadcrumb-sep" aria-hidden="true">&gt;</span>
        <span class="breadcrumb-current">${escapeHtml(isAllSubjectsMode ? "Hasil Pencarian" : subject.name)}</span>
      </nav>

      <section class="list-header-bar">
        <div class="level-summary-card">
          <span class="summary-icon-box" aria-hidden="true">${ICONS[subject.icon] || ICONS.globe}</span>
          <div>
            <h1 class="summary-title">${escapeHtml(isAllSubjectsMode ? "SEMUA MATERI & PERTANYAAN" : subject.isKejuruan ? subject.name : subject.title)}</h1>
            <p class="summary-subtitle">${escapeHtml(isAllSubjectsMode ? "SMP & SMA/K" : subject.level)}</p>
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
              placeholder="Cari Judul Pertanyaan atau topik..."
              value="${escapeHtml(searchQuery)}"
              aria-label="Cari judul pertanyaan atau topik"
            />
          </div>
          <button type="submit" class="action-btn action-btn-primary search-submit-btn">Cari</button>
        </form>
      </section>

      <section class="materials-panel" aria-label="Materi Pembelajaran">
        <div class="materials-panel-header">
          <h2 class="materials-panel-title">Materi Pembelajaran</h2>
          <button type="button" id="toggleAllMaterialsBtn" class="action-btn action-btn-soft action-btn-sm">
            ${showAllMaterials ? "Tampilkan Materi Mapel Ini" : `Lihat Semua Materi (${MATERIALS.length})`}
          </button>
        </div>
        ${
          filteredMaterials.length
            ? `
            <div class="material-list" id="materialList">
              ${filteredMaterials
                .map((mat) => {
                  const tag = mat.href ? "a" : "article";
                  const hrefAttr = mat.href ? `href="${escapeHtml(mat.href)}"` : "";
                  return `
                    <${tag} class="material-card" ${hrefAttr}>
                      <span class="material-icon">${mat.iconSvg}</span>
                      <span class="material-info">
                        <strong>${escapeHtml(mat.title)}</strong>
                        <span class="material-meta">
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m2 8 10-5 10 5-10 5L2 8Z" />
                            <path d="M6 10.2v5.1c3.7 2.5 8.3 2.5 12 0v-5.1M22 8v6" />
                          </svg>
                          ${escapeHtml(mat.subject)} <i>•</i> ${escapeHtml(mat.levelLabel)}
                        </span>
                      </span>
                      ${mat.href ? '<span class="material-cta">Buka Materi &rarr;</span>' : ""}
                    </${tag}>
                  `;
                })
                .join("")}
            </div>
          `
            : `
            <div class="empty-state" style="padding:20px;">
              <p style="margin:0;">Belum ada modul materi khusus untuk ${escapeHtml(subject.name)}. Klik <strong>Lihat Semua Materi (${MATERIALS.length})</strong> untuk membuka materi yang tersedia seperti <em>Integral Tentu</em>.</p>
            </div>
          `
        }
      </section>

      <div class="list-toolbar">
        <p class="list-count-text">
          Menampilkan <strong>${matchingQuestions.length}</strong> pertanyaan ${isAllSubjectsMode ? "" : `untuk <strong>${escapeHtml(subject.name)}</strong>`}
          ${query ? ` dengan kata kunci "<strong>${escapeHtml(searchQuery)}</strong>"` : ""}
        </p>
        <div class="toolbar-actions">
          ${query ? '<button type="button" id="clearSubjectSearchBtn" class="action-btn action-btn-outline action-btn-sm">Reset Pencarian</button>' : ""}
          <a href="${askHref}" class="action-btn action-btn-soft action-btn-sm">+ Ajukan Pertanyaan</a>
        </div>
      </div>

      ${
        paginated.length
          ? `
          <div class="question-list-card">
            ${paginated
              .map(
                (q) => `
                <a class="question-row" href="${escapeHtml(q.detailHref)}">
                  <div class="question-row-left">
                    <span class="avatar-circle" aria-hidden="true">${escapeHtml(q.initials)}</span>
                    <div class="question-row-body">
                      <h3 class="question-row-title">${escapeHtml(q.title)}</h3>
                      <div class="question-meta">
                        <span class="q-badge q-badge-subject">${escapeHtml(q.subjectName)}</span>
                        <span class="q-badge q-badge-level">${escapeHtml(q.level)}</span>
                        ${
                          q.hasBest
                            ? `<span class="q-badge q-badge-best">
                                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                                 Jawaban Terbaik
                               </span>`
                            : ""
                        }
                        <span>${escapeHtml(q.author)} · ${escapeHtml(q.timeAgo)}</span>
                      </div>
                    </div>
                  </div>
                  <div class="question-row-right">${q.answerCount} Jawaban</div>
                </a>
              `,
              )
              .join("")}
          </div>
        `
          : `
          <div class="empty-state">
            <h3>Belum ada pertanyaan yang cocok</h3>
            <p>Jadilah yang pertama mengajukan pertanyaan untuk mata pelajaran ini.</p>
            <a href="${askHref}" class="action-btn action-btn-primary">Ajukan Pertanyaan</a>
          </div>
        `
      }

      ${renderPagination(matchingQuestions.length)}
    `;

    document.getElementById("subjectSearchForm").addEventListener("submit", (event) => {
      event.preventDefault();
      searchQuery = document.getElementById("subjectSearchInput").value;
      currentPage = 1;
      render();
    });

    const toggleMatBtn = document.getElementById("toggleAllMaterialsBtn");
    if (toggleMatBtn) {
      toggleMatBtn.addEventListener("click", () => {
        showAllMaterials = !showAllMaterials;
        render();
      });
    }

    const clearBtn = document.getElementById("clearSubjectSearchBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        searchQuery = "";
        currentPage = 1;
        render();
      });
    }

    app.querySelectorAll(".page-btn[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = Number(btn.dataset.page);
        if (!Number.isNaN(p) && p >= 1 && p <= totalPages) {
          currentPage = p;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });
  }

  render();
});
