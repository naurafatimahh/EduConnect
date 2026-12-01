document.addEventListener('DOMContentLoaded', function () {
  const subjects = {
    'SMP': ['Matematika', 'IPA', 'IPS', 'Bahasa Indonesia', 'Bahasa Inggris', 'PPKn'],
    'SMA/SMK': ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Bahasa Indonesia', 'Bahasa Inggris', 'Kewarganegaraan', 'Pemrograman']
  };

  const form = document.getElementById('askForm');
  const title = document.getElementById('askTitle');
  const body = document.getElementById('askBody');
  const level = document.getElementById('askLevel');
  const subject = document.getElementById('askSubject');
  const toast = document.getElementById('askToast');

  level.addEventListener('change', function () {
    const list = subjects[level.value] || [];
    subject.innerHTML = '';
    subject.add(new Option('Pilih Mata Pelajaran', ''));
    list.forEach(function (name) { subject.add(new Option(name, name)); });
    subject.disabled = !list.length;
  });

  // Hapus tanda error begitu pengguna memperbaiki isian
  [title, body, level, subject].forEach(function (field) {
    field.addEventListener('input', function () { field.classList.remove('is-invalid'); });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const checks = [
      [title, title.value.trim().length >= 10],
      [body, body.value.trim().length >= 20],
      [level, level.value !== ''],
      [subject, subject.value !== '']
    ];
    let firstInvalid = null;
    checks.forEach(function (check) {
      check[0].classList.toggle('is-invalid', !check[1]);
      if (!check[1] && !firstInvalid) firstInvalid = check[0];
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Belum ada backend: disimpan di localStorage browser ini saja (lihat PRD bagian 9)
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem('educonnectQuestions') || '[]'); } catch (e) {}
    let author = '';
    try { author = JSON.parse(localStorage.getItem('educonnectFigmaProfile') || '{}').fullName; } catch (e) {}
    saved.unshift({
      title: title.value.trim(),
      body: body.value.trim(),
      level: level.value,
      subject: subject.value,
      author: author || 'Pengguna',
      time: Date.now()
    });
    localStorage.setItem('educonnectQuestions', JSON.stringify(saved));

    form.reset();
    level.dispatchEvent(new Event('change'));
    toast.classList.add('show');
    setTimeout(function () { window.location.href = 'forum.html'; }, 1800);
  });
});
