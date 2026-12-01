// Menampilkan pertanyaan dari localStorage di atas kartu statis. Harus dimuat sebelum script.js agar ikut dianimasikan.
(function () {
  const feed = document.querySelector('.forum-feed');
  if (!feed) return;

  let questions = [];
  try { questions = JSON.parse(localStorage.getItem('educonnectQuestions') || '[]'); } catch (e) {}

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text; // textContent: input pengguna tidak dieksekusi sebagai HTML
    return node;
  }

  function ago(ms) {
    const min = Math.floor((Date.now() - ms) / 60000);
    if (min < 1) return 'baru saja';
    if (min < 60) return min + ' menit lalu';
    if (min < 1440) return Math.floor(min / 60) + ' jam lalu';
    return Math.floor(min / 1440) + ' hari lalu';
  }

  questions.slice().reverse().forEach(function (q) {
    const card = el('article', 'card-forum bg-white rounded-4 border p-4');

    const head = el('div', 'd-flex justify-content-between align-items-start mb-3');
    const who = el('div', 'd-flex align-items-center gap-3');
    const initials = q.author.split(/\s+/).map(function (w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
    who.appendChild(el('div', 'avatar-user flex-shrink-0', initials));
    const info = el('div');
    info.appendChild(el('h6', 'fw-bold mb-0 text-dark user-name', q.author));
    info.appendChild(el('small', 'text-muted user-sub', q.level.split('/')[0] + ' · ' + ago(q.time)));
    who.appendChild(info);
    const badges = el('div', 'd-flex align-items-center gap-2');
    badges.appendChild(el('span', 'badge-forum-mapel', q.subject));
    badges.appendChild(el('span', 'badge-forum-jenjang', q.level));
    head.append(who, badges);

    const foot = el('div', 'd-flex justify-content-end align-items-center pt-2');
    const count = el('span', 'text-success fw-semibold small d-flex align-items-center gap-1');
    count.appendChild(el('i', 'bi bi-check-circle'));
    count.appendChild(el('span', 'text-dark', '0 Jawaban'));
    foot.appendChild(count);

    const titleLink = el('a', 'text-dark text-decoration-none', q.title);
    titleLink.href = 'question-detail.html?id=' + q.time;
    const title = el('h6', 'fw-bold text-dark forum-question-title mb-2 judul-tanya');
    title.appendChild(titleLink);

    card.append(
      head,
      title,
      el('p', 'forum-question-desc text-muted mb-3', q.body),
      el('hr', 'forum-divider my-2'),
      foot
    );
    feed.prepend(card);
  });
})();
