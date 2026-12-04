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
      isi("Bagaimana cara menyelesaikan persamaan kuadrat?", "Matematika", 0),
      isi("Apa perbedaan stack dan queue?", "Pemrograman", 9),
    ],
    answers: [isi("Cara menyetarakan persamaan reaksi kimia", "Kimia", 12)],
  };
}
