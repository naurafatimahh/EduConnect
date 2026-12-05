// Data Perjalanan Belajar: isi localStorage, atau data contoh selama belum ada aktivitas sama sekali.
// Data contoh tidak disimpan, jadi tidak ikut muncul di Forum.
function bacaPerjalanan() {
  const baca = function (key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
      return [];
    }
  };
  const asli = {
    learned: baca("educonnectLearned"),
    questions: baca("educonnectQuestions"),
    answers: baca("educonnectAnswers"),
  };
  if (asli.learned.length || asli.questions.length || asli.answers.length) {
    return asli;
  }

  const hariLalu = function (n) {
    return Date.now() - n * 86400000;
  };
  const isi = function (title, subject, hari) {
    return { title: title, subject: subject, level: "SMA/SMK", time: hariLalu(hari) };
  };
  return {
    learned: [
      isi("Integral Tentu: Cara Menghitung dan Contohnya", "Matematika", 0),
      isi("Reaksi Redoks: Pengertian dan Penerapannya", "Kimia", 8),
      isi("Struktur Data: Stack dan Queue", "Pemrograman", 10),
    ],
    questions: [
      isi("Bagaimana cara menyelesaikan persamaan kuadrat dengan rumus abc?", "Matematika", 0),
      isi("Apa perbedaan perulangan for dan while?", "Pemrograman", 9),
    ],
    answers: [isi("Bagaimana cara menyetarakan persamaan reaksi kimia?", "Kimia", 12)],
  };
}

// EduPoints: jawaban +2, jawaban ditandai membantu +10, naik level tiap 50 poin.
// shortcut: tanpa backend tidak ada pengguna lain yang menandai "membantu", jadi angkanya contoh; ganti saat ada backend.
function hitungEduPoints(data) {
  const membantu = 5;
  const poin = data.answers.length * 2 + membantu * 10;
  return {
    poin: poin,
    level: Math.floor(poin / 50) + 1,
    keLevel: poin % 50, // dari 50
    badges: [
      { nama: "Helpful Friend", syarat: "5 jawaban membantu", dapat: membantu >= 5, jumlah: membantu, target: 5 },
      { nama: "Active Learner", syarat: "5 materi selesai", dapat: data.learned.length >= 5, jumlah: data.learned.length, target: 5 },
    ],
  };
}
