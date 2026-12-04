// Tab "Perjalanan Belajar" di profil. Semua data dari localStorage browser ini (tanpa backend).
document.addEventListener('DOMContentLoaded', function () {
  if (!document.getElementById('journey')) return;

  const $ = function (id) { return document.getElementById(id); };

  // shortcut: jumlah materi per mapel ditulis manual (samakan dengan materi.html), ganti bila materi sudah punya data sendiri
  const CATALOG = { Matematika: 1, Kimia: 1, Kewarganegaraan: 1, Pemrograman: 1 };

  const data = bacaPerjalanan();
  const learned = data.learned;
  const questions = data.questions;
  const answers = data.answers;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text; // textContent: isi buatan pengguna tidak dijalankan sebagai HTML
    return node;
  }

  function bar(percent, label) {
    const wrap = el('div', 'progress');
    wrap.setAttribute('role', 'progressbar');
    wrap.setAttribute('aria-label', label);
    wrap.setAttribute('aria-valuemin', '0');
    wrap.setAttribute('aria-valuemax', '100');
    wrap.setAttribute('aria-valuenow', String(percent));
    const fill = el('div', 'progress-bar');
    fill.style.width = percent + '%';
    wrap.appendChild(fill);
    return wrap;
  }

  function item(title, pills, href) {
    const card = el('a', 'profile-question d-block text-decoration-none');
    card.href = href;
    card.appendChild(el('h4', '', title));
    const row = el('div');
    pills.forEach(function (text) { row.appendChild(el('span', '', text)); });
    card.appendChild(row);
    return card;
  }

  function empty(text) {
    return el('p', 'journey-note', text);
  }

  const dateText = function (ms) {
    return new Date(ms).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // Target mingguan: minggu berjalan dihitung dari Senin 00:00; materi selesai, pertanyaan, dan jawaban masing-masing 1 aktivitas
  const now = new Date();
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)).getTime();
  const doneThisWeek = learned.concat(questions, answers).filter(function (x) { return x.time >= weekStart; }).length;

  const targetInput = $('weeklyTarget');
  const savedTarget = parseInt(localStorage.getItem('educonnectWeeklyTarget'), 10);
  if (savedTarget >= 1) targetInput.value = savedTarget;

  function renderWeekly() {
    const target = Math.min(50, Math.max(1, parseInt(targetInput.value, 10) || 1));
    const percent = Math.min(100, Math.round(doneThisWeek / target * 100));
    const meter = $('weeklyBar');
    meter.setAttribute('aria-valuenow', String(percent));
    meter.firstElementChild.style.width = percent + '%';
    $('weeklyText').textContent = doneThisWeek + ' dari ' + target + ' aktivitas minggu ini' +
      (doneThisWeek >= target ? ' - target tercapai.' : '. Selesaikan materi, bertanya, atau menjawab untuk menambah.');
  }
  targetInput.addEventListener('change', function () {
    const target = Math.min(50, Math.max(1, parseInt(targetInput.value, 10) || 1));
    targetInput.value = target;
    localStorage.setItem('educonnectWeeklyTarget', String(target));
    renderWeekly();
  });
  renderWeekly();

  // EduPoints: level dan badge di kolom kiri profil
  const edu = hitungEduPoints(data);
  $('eduPoin').textContent = edu.poin;
  $('eduLevel').textContent = 'Level ' + edu.level;
  $('eduBar').setAttribute('aria-valuenow', String(edu.keLevel));
  $('eduBar').firstElementChild.style.width = edu.keLevel * 2 + '%';
  $('eduSisa').textContent = (50 - edu.keLevel) + ' poin lagi ke Level ' + (edu.level + 1);
  edu.badges.forEach(function (badge) {
    const li = el('li', 'edu-badge' + (badge.dapat ? '' : ' terkunci'));
    li.appendChild(el('i', 'bi ' + (badge.dapat ? 'bi-award-fill' : 'bi-lock')));
    const info = el('div');
    info.appendChild(el('strong', '', badge.nama));
    info.appendChild(el('small', '', (badge.dapat ? 'Diraih: ' : 'Terkunci: ') + badge.syarat));
    li.appendChild(info);
    $('eduBadges').appendChild(li);
  });

  // Progress per mata pelajaran
  const subjects = new Set(Object.keys(CATALOG));
  learned.concat(questions, answers).forEach(function (x) { if (x.subject) subjects.add(x.subject); });
  const subjectBox = $('subjectProgress');
  subjects.forEach(function (name) {
    const total = CATALOG[name] || 0;
    const done = learned.filter(function (x) { return x.subject === name; }).length;
    const q = questions.filter(function (x) { return x.subject === name; }).length;
    const a = answers.filter(function (x) { return x.subject === name; }).length;
    const percent = total ? Math.min(100, Math.round(done / total * 100)) : 0;

    const row = el('div', 'journey-subject');
    const head = el('div', 'journey-subject-head');
    head.appendChild(el('strong', '', name));
    head.appendChild(el('span', '', total ? done + ' dari ' + total + ' materi' : 'Belum ada materi'));
    row.appendChild(head);
    if (total) row.appendChild(bar(percent, 'Progress ' + name));
    row.appendChild(el('small', 'journey-note', q + ' pertanyaan, ' + a + ' jawaban'));
    subjectBox.appendChild(row);
  });

  // Materi yang sudah dipelajari
  const learnedBox = $('learnedList');
  if (!learned.length) {
    learnedBox.appendChild(empty('Belum ada materi yang ditandai selesai. Buka sebuah materi lalu klik Tandai Selesai.'));
  }
  learned.forEach(function (x) {
    learnedBox.appendChild(item(x.title, [x.subject, x.level, dateText(x.time)],
      // baru Integral Tentu yang punya halaman detail; materi lain dibuka lewat pencarian
      x.title.indexOf('Integral Tentu') === 0 ? 'detail-materi.html' : 'materi.html?q=' + encodeURIComponent(x.title)));
  });

  // Riwayat pertanyaan dan jawaban (10 terbaru)
  const history = questions.map(function (x) { return { kind: 'Pertanyaan', title: x.title, subject: x.subject, time: x.time }; })
    .concat(answers.map(function (x) { return { kind: 'Jawaban', title: x.title, subject: x.subject, time: x.time }; }))
    .sort(function (a, b) { return b.time - a.time; })
    .slice(0, 10);
  const historyBox = $('historyList');
  if (!history.length) {
    historyBox.appendChild(empty('Belum ada pertanyaan atau jawaban yang kamu kirim.'));
  }
  history.forEach(function (x) {
    historyBox.appendChild(item(x.title, [x.kind, x.subject, dateText(x.time)],
      'forum.html?q=' + encodeURIComponent(x.title)));
  });
});
