/* =========================================================
   detail-materi-video.js
   KODE LENGKAP untuk halaman Detail Materi EduConnect.

   Bagian 1: Pemutar video
   - Putar / jeda
   - Waktu dan progress bar
   - Volume / mute
   - Subtitle / CC
   - Kecepatan pemutaran
   - Picture-in-picture
   - Layar penuh

   Bagian 2: Forum diskusi
   - Mengirim pertanyaan tanpa nama
   - Menampilkan pertanyaan pada daftar diskusi
   - Menyimpan pertanyaan di localStorage browser

   Catatan: pertanyaan belum dibagikan ke pengguna lain karena
   project ini belum dihubungkan ke backend/database.
   ========================================================= */

/* ==================== BAGIAN 1: PEMUTAR VIDEO ==================== */
(function () {
  'use strict';

  var frame = document.getElementById('videoFrame');
  var video = document.getElementById('lessonVideo');
  if (!frame || !video) return;

  var playBtn = document.getElementById('vcPlay');
  var timeEl = document.getElementById('vcTime');
  var progress = document.getElementById('vcProgress');
  var bar = document.getElementById('vcProgressBar');
  var muteBtn = document.getElementById('vcMute');
  var ccBtn = document.getElementById('vcCC');
  var settingsBtn = document.getElementById('vcSettings');
  var menu = document.getElementById('vcMenu');
  var pipBtn = document.getElementById('vcPip');
  var fullBtn = document.getElementById('vcFull');

  function noop() {}

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = Math.floor(sec % 60);
    return h ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function safe(promise) {
    if (promise && typeof promise.catch === 'function') promise.catch(noop);
  }

  /* ---------- Putar / jeda ---------- */
  function togglePlay() {
    if (video.paused || video.ended) {
      safe(video.play());
    } else {
      video.pause();
    }
  }

  function syncPlayState() {
    var playing = !video.paused && !video.ended;
    playBtn.classList.toggle('is-playing', playing);
    playBtn.setAttribute('aria-label', playing ? 'Jeda' : 'Putar');
  }

  playBtn.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);
  video.addEventListener('play', syncPlayState);
  video.addEventListener('pause', syncPlayState);
  video.addEventListener('ended', syncPlayState);

  /* ---------- Waktu & progres ---------- */
  function updateTime() {
    if (isFinite(video.duration)) {
      timeEl.textContent = fmt(video.currentTime) + ' / ' + fmt(video.duration);
      var pct = (video.currentTime / video.duration) * 100;
      bar.style.width = pct + '%';
      progress.setAttribute('aria-valuenow', String(Math.round(pct)));
    }
  }

  video.addEventListener('loadedmetadata', updateTime);
  video.addEventListener('durationchange', updateTime);
  video.addEventListener('timeupdate', updateTime);

  var dragging = false;

  function seekFromPointer(e) {
    if (!isFinite(video.duration)) return;
    var rect = progress.getBoundingClientRect();
    var ratio = (e.clientX - rect.left) / rect.width;
    ratio = Math.min(1, Math.max(0, ratio));
    video.currentTime = ratio * video.duration;
    updateTime();
  }

  progress.addEventListener('pointerdown', function (e) {
    dragging = true;
    if (progress.setPointerCapture) progress.setPointerCapture(e.pointerId);
    seekFromPointer(e);
  });
  progress.addEventListener('pointermove', function (e) {
    if (dragging) seekFromPointer(e);
  });
  progress.addEventListener('pointerup', function () { dragging = false; });
  progress.addEventListener('pointercancel', function () { dragging = false; });

  progress.addEventListener('keydown', function (e) {
    if (!isFinite(video.duration)) return;
    if (e.key === 'ArrowRight') {
      video.currentTime = Math.min(video.duration, video.currentTime + 5);
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      video.currentTime = Math.max(0, video.currentTime - 5);
      e.preventDefault();
    }
  });

  /* ---------- Volume / mute ---------- */
  function syncMuteState() {
    var muted = video.muted || video.volume === 0;
    muteBtn.classList.toggle('is-muted', muted);
    muteBtn.setAttribute('aria-label', muted ? 'Nyalakan suara' : 'Matikan suara');
  }

  muteBtn.addEventListener('click', function () {
    video.muted = !video.muted;
  });
  video.addEventListener('volumechange', syncMuteState);

  /* ---------- CC (teks) ---------- */
  var track = video.textTracks && video.textTracks[0];
  if (track) track.mode = 'hidden'; // dimuat tapi belum ditampilkan

  ccBtn.addEventListener('click', function () {
    track = track || (video.textTracks && video.textTracks[0]);
    if (!track) return;
    var turnOn = track.mode !== 'showing';
    track.mode = turnOn ? 'showing' : 'hidden';
    ccBtn.classList.toggle('is-on', turnOn);
    ccBtn.setAttribute('aria-pressed', String(turnOn));
  });

  /* ---------- Pengaturan: kecepatan putar ---------- */
  function setMenu(open) {
    menu.hidden = !open;
    settingsBtn.setAttribute('aria-expanded', String(open));
  }

  settingsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    setMenu(menu.hidden);
  });

  menu.addEventListener('click', function (e) {
    var item = e.target.closest('button[data-speed]');
    if (!item) return;
    video.playbackRate = parseFloat(item.getAttribute('data-speed'));
    Array.prototype.forEach.call(menu.querySelectorAll('button[data-speed]'), function (b) {
      b.setAttribute('aria-checked', String(b === item));
    });
    setMenu(false);
  });

  document.addEventListener('click', function (e) {
    if (!menu.hidden && !menu.contains(e.target) && e.target !== settingsBtn) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) {
      setMenu(false);
      settingsBtn.focus();
    }
  });

  /* ---------- Picture-in-picture ---------- */
  var pipSupported = !!(document.pictureInPictureEnabled && video.requestPictureInPicture);
  if (!pipSupported) {
    pipBtn.setAttribute('aria-disabled', 'true');
    pipBtn.setAttribute('title', 'Picture-in-picture tidak didukung browser ini');
  }

  pipBtn.addEventListener('click', function () {
    if (!pipSupported) return;
    if (document.pictureInPictureElement) {
      safe(document.exitPictureInPicture());
    } else {
      safe(video.requestPictureInPicture());
    }
  });

  /* ---------- Layar penuh ---------- */
  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  fullBtn.addEventListener('click', function () {
    try {
      if (fullscreenElement()) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) safe(exit.call(document));
      } else {
        var enter = frame.requestFullscreen || frame.webkitRequestFullscreen;
        if (enter) safe(enter.call(frame));
      }
    } catch (err) { /* abaikan */ }
  });

  function syncFullscreenState() {
    var on = fullscreenElement() === frame;
    fullBtn.setAttribute('aria-label', on ? 'Keluar dari layar penuh' : 'Layar penuh');
  }
  document.addEventListener('fullscreenchange', syncFullscreenState);
  document.addEventListener('webkitfullscreenchange', syncFullscreenState);

  /* ---------- Aksesibilitas: Enter/Spasi untuk ikon role="button" ---------- */
  Array.prototype.forEach.call(
    frame.querySelectorAll('.video-controls [role="button"]'),
    function (el) {
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
    }
  );

  /* ---------- Kondisi awal ---------- */
  syncPlayState();
  syncMuteState();
})();

/* ==================== BAGIAN 2: FORUM DISKUSI ==================== */
(function () {
  'use strict';

  var form = document.getElementById('discussionForm');
  var questionInput = document.getElementById('studentQuestion');
  var postsContainer = document.getElementById('discussionPosts');
  var countElement = document.getElementById('discussionCount');
  var statusElement = document.getElementById('discussionStatus');

  if (!form || !questionInput || !postsContainer || !countElement) {
    return;
  }

  var STORAGE_KEY = 'educonnect-integral-tentu-questions-v2';
  var initialCommentCount = 2;

  function readSavedQuestions() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved)
        ? saved.filter(function (item) {
            return item && typeof item.question === 'string';
          })
        : [];
    } catch (error) {
      return [];
    }
  }

  var savedQuestions = readSavedQuestions();

  function createQuestionPost(item) {
    var post = document.createElement('div');
    post.className = 'post discussion-user-post';

    var avatar = document.createElement('div');
    avatar.className = 'post-avatar post-avatar-student';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = 'S';

    var body = document.createElement('div');
    body.className = 'post-body';

    var meta = document.createElement('div');
    meta.className = 'post-meta';

    var label = document.createElement('strong');
    label.className = 'post-name';
    label.textContent = 'Siswa';

    var time = document.createElement('time');
    time.className = 'post-time';
    time.textContent = 'Baru saja';
    if (item.createdAt) {
      time.dateTime = item.createdAt;
    }

    var text = document.createElement('p');
    text.className = 'post-text';
    text.textContent = item.question;

    meta.appendChild(label);
    meta.appendChild(time);
    body.appendChild(meta);
    body.appendChild(text);
    post.appendChild(avatar);
    post.appendChild(body);

    return post;
  }

  function updateCount() {
    countElement.textContent = (initialCommentCount + savedQuestions.length) + ' komentar';
  }

  function showStatus(message, isError) {
    if (!statusElement) return;
    statusElement.textContent = message;
    statusElement.classList.toggle('is-error', Boolean(isError));
  }

  // Tampilkan pertanyaan yang pernah dikirim dari browser ini.
  savedQuestions.forEach(function (item) {
    postsContainer.insertBefore(createQuestionPost(item), postsContainer.firstChild);
  });
  updateCount();

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var question = questionInput.value.trim();
    if (question.length < 3) {
      showStatus('Tulis pertanyaan terlebih dahulu (minimal 3 karakter).', true);
      questionInput.focus();
      return;
    }

    var newQuestion = {
      question: question.slice(0, 1000),
      createdAt: new Date().toISOString()
    };

    savedQuestions.unshift(newQuestion);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedQuestions));
    } catch (error) {
      savedQuestions.shift();
      showStatus('Pertanyaan tidak dapat disimpan di browser ini. Coba lagi.', true);
      return;
    }

    postsContainer.insertBefore(createQuestionPost(newQuestion), postsContainer.firstChild);
    updateCount();
    form.reset();
    showStatus('Pertanyaan berhasil dikirim.', false);
    questionInput.focus();
  });
})();
