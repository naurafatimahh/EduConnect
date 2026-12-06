document.addEventListener("DOMContentLoaded", () => {
  const discussionKey = "educonnectMateriDiskusi";
  const currentUserKey = "educonnectCurrentUser";
  const usersKey = "educonnectUsers";
  const params = new URLSearchParams(window.location.search);
  const materialsData = window.EDUCONNECT_MATERIALS_DATA;
  const material =
    (materialsData &&
      params.get("id") &&
      materialsData.findMaterialById(params.get("id"))) ||
    (materialsData && materialsData.DEFAULT_DETAIL_MATERIAL);
  const materialId = material ? material.id : "integral-tentu";
  const form = document.getElementById("discussionForm");
  const input = document.getElementById("discussionInput");
  const list = document.getElementById("discussionList");
  const emptyState = document.getElementById("discussionEmpty");
  const count = document.getElementById("discussionCount");
  const status = document.getElementById("discussionStatus");
  const currentNameEl = document.getElementById("discussionCurrentName");
  const currentAvatarEl = document.getElementById("discussionCurrentAvatar");

  if (!form || !input || !list || !emptyState || !materialId) return;

  function readCurrentAccount() {
    try {
      const currentId = localStorage.getItem(currentUserKey);
      const users = JSON.parse(localStorage.getItem(usersKey) || "[]");
      if (!currentId || !Array.isArray(users)) return null;
      return users.find((user) => user && user.id === currentId) || null;
    } catch (error) {
      return null;
    }
  }

  const account = readCurrentAccount();
  const currentUser = {
    name:
      (account &&
        typeof (account.fullName || account.name) === "string" &&
        (account.fullName || account.name).trim()) ||
      "Pengguna EduConnect",
    key: account && account.id ? account.id : "anonymous",
  };
  const accountId = currentUser.key;
  const accountDiscussionKey = `${discussionKey}:${accountId}:${materialId}`;

  function initials(name) {
    return String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "PE";
  }

  function makeId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function readDiscussions() {
    try {
      const raw = localStorage.getItem(accountDiscussionKey);
      if (raw === null) return null;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Invalid discussion data");
      return parsed;
    } catch (error) {
      setStatus("Diskusi tersimpan tidak dapat dibaca; contoh komentar ditampilkan.", "error");
      return null;
    }
  }

  let comments = readDiscussions();

  function createSampleComments() {
    const title = material ? material.title : "materi ini";
    const now = Date.now();
    return [
      {
        id: makeId(),
        name: "Nadia Putri",
        text: `Penjelasan tentang "${title}" akhirnya bikin konsepnya lebih kebayang. Terima kasih!`,
        createdAt: now - 7 * 60 * 1000,
        likes: 3,
        likedBy: [],
        replies: [
          {
            id: makeId(),
            name: "Rafi Pratama",
            text: "Setuju, contoh langkah demi langkahnya sangat membantu.",
            createdAt: now - 4 * 60 * 1000,
          },
        ],
      },
      {
        id: makeId(),
        name: "Dimas Saputra",
        text: `Aku sedang belajar "${title}". Bagian contoh soalnya membantu menghubungkan materi dengan latihan.`,
        createdAt: now - 18 * 60 * 1000,
        likes: 1,
        likedBy: [],
        replies: [],
      },
    ];
  }

  if (comments === null) {
    comments = createSampleComments();
    saveDiscussions();
  }

  function setStatus(message, type) {
    status.textContent = message;
    status.classList.toggle("is-error", type === "error");
    status.classList.toggle("is-success", type === "success");
  }

  function saveDiscussions() {
    try {
      localStorage.setItem(accountDiscussionKey, JSON.stringify(comments));
      return true;
    } catch (error) {
      setStatus("Diskusi gagal disimpan. Periksa ruang penyimpanan browser.", "error");
      return false;
    }
  }

  function relativeTime(timestamp) {
    const seconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
    if (seconds < 60) return "Baru saja";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} menit lalu`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} jam lalu`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} hari lalu`;
    return new Date(timestamp).toLocaleDateString("id-ID");
  }

  function createAvatar(name, className) {
    const avatar = document.createElement("span");
    avatar.className = `discussion-avatar ${className || ""}`.trim();
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = initials(name);
    return avatar;
  }

  function createCommentText(text) {
    const paragraph = document.createElement("p");
    paragraph.className = "discussion-comment-text";
    paragraph.textContent = text;
    return paragraph;
  }

  function createMeta(name, timestamp) {
    const meta = document.createElement("div");
    meta.className = "discussion-comment-meta";
    const author = document.createElement("span");
    author.className = "discussion-comment-name";
    author.textContent = name;
    const time = document.createElement("time");
    time.className = "discussion-comment-time";
    time.dateTime = new Date(timestamp).toISOString();
    time.textContent = relativeTime(timestamp);
    meta.append(author, time);
    return meta;
  }

  function createReply(reply) {
    const article = document.createElement("article");
    article.className = "discussion-reply";
    const body = document.createElement("div");
    body.className = "discussion-comment-body";
    body.append(createMeta(reply.name, reply.createdAt), createCommentText(reply.text));
    article.append(createAvatar(reply.name), body);
    return article;
  }

  function createReplyForm(commentId) {
    const replyForm = document.createElement("form");
    replyForm.className = "discussion-reply-form";
    replyForm.dataset.commentId = commentId;

    const textarea = document.createElement("textarea");
    textarea.name = "reply";
    textarea.rows = 2;
    textarea.maxLength = 1000;
    textarea.placeholder = "Tulis balasan...";
    textarea.setAttribute("aria-label", "Tulis balasan");
    textarea.required = true;

    const footer = document.createElement("div");
    footer.className = "discussion-reply-footer";
    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "discussion-reply-cancel";
    cancelButton.dataset.action = "cancel-reply";
    cancelButton.textContent = "Batal";
    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.className = "discussion-reply-submit";
    submitButton.textContent = "Balas";
    footer.append(cancelButton, submitButton);
    replyForm.append(textarea, footer);
    return replyForm;
  }

  function render() {
    list.replaceChildren();
    const ordered = [...comments].sort((a, b) => b.createdAt - a.createdAt);
    emptyState.hidden = ordered.length > 0;
    const replyCount = ordered.reduce(
      (total, comment) =>
        total + (Array.isArray(comment.replies) ? comment.replies.length : 0),
      0,
    );
    const total = ordered.length + replyCount;
    count.textContent = `${total} komentar`;

    ordered.forEach((comment) => {
      const article = document.createElement("article");
      article.className = "discussion-comment";
      article.dataset.commentId = comment.id;

      const main = document.createElement("div");
      main.className = "discussion-comment-main";
      const body = document.createElement("div");
      body.className = "discussion-comment-body";
      body.append(
        createMeta(comment.name, comment.createdAt),
        createCommentText(comment.text),
      );

      const actions = document.createElement("div");
      actions.className = "discussion-actions";
      const likeButton = document.createElement("button");
      const liked =
        Array.isArray(comment.likedBy) &&
        comment.likedBy.includes(currentUser.key);
      likeButton.type = "button";
      likeButton.className = `discussion-action${liked ? " is-liked" : ""}`;
      likeButton.dataset.action = "like";
      likeButton.setAttribute("aria-pressed", String(liked));
      const likeIcon = document.createElement("i");
      likeIcon.className = `bi ${liked ? "bi-heart-fill" : "bi-heart"}`;
      likeIcon.setAttribute("aria-hidden", "true");
      const likeCount = document.createElement("span");
      likeCount.textContent = String(comment.likes || 0);
      likeButton.append(likeIcon, likeCount);

      const replyButton = document.createElement("button");
      replyButton.type = "button";
      replyButton.className = "discussion-action";
      replyButton.dataset.action = "reply";
      const replyIcon = document.createElement("i");
      replyIcon.className = "bi bi-reply";
      replyIcon.setAttribute("aria-hidden", "true");
      const replyLabel = document.createElement("span");
      replyLabel.textContent = "Balas";
      replyButton.append(replyIcon, replyLabel);
      actions.append(likeButton, replyButton);
      body.append(actions);
      main.append(createAvatar(comment.name), body);
      article.append(main);

      if (Array.isArray(comment.replies) && comment.replies.length) {
        const replies = document.createElement("div");
        replies.className = "discussion-replies";
        comment.replies
          .slice()
          .sort((a, b) => b.createdAt - a.createdAt)
          .forEach((reply) => replies.append(createReply(reply)));
        article.append(replies);
      }

      list.append(article);
    });
  }

  currentNameEl.textContent = currentUser.name;
  currentAvatarEl.textContent = initials(currentUser.name);
  render();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      setStatus("Komentar tidak boleh kosong.", "error");
      input.focus();
      return;
    }

    comments.unshift({
      id: makeId(),
      name: currentUser.name,
      text,
      createdAt: Date.now(),
      likes: 0,
      likedBy: [],
      replies: [],
    });
    const saved = saveDiscussions();
    render();
    input.value = "";
    setStatus(
      saved ? "Komentar berhasil dikirim." : "Komentar ditampilkan, tetapi gagal disimpan.",
      saved ? "success" : "error",
    );
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const commentArticle = button.closest(".discussion-comment");
    if (!commentArticle) return;
    const comment = comments.find(
      (item) => item.id === commentArticle.dataset.commentId,
    );
    if (!comment) return;

    if (button.dataset.action === "like") {
      if (!Array.isArray(comment.likedBy)) comment.likedBy = [];
      const likeIndex = comment.likedBy.indexOf(currentUser.key);
      if (likeIndex >= 0) {
        comment.likedBy.splice(likeIndex, 1);
        comment.likes = Math.max(0, (comment.likes || 0) - 1);
      } else {
        comment.likedBy.push(currentUser.key);
        comment.likes = (comment.likes || 0) + 1;
      }
      saveDiscussions();
      render();
    } else if (button.dataset.action === "reply") {
      const existingForm = commentArticle.querySelector(".discussion-reply-form");
      if (existingForm) {
        existingForm.remove();
      } else {
        commentArticle.append(createReplyForm(comment.id));
        commentArticle.querySelector(".discussion-reply-form textarea").focus();
      }
    } else if (button.dataset.action === "cancel-reply") {
      button.closest(".discussion-reply-form").remove();
    }
  });

  list.addEventListener("submit", (event) => {
    const replyForm = event.target.closest(".discussion-reply-form");
    if (!replyForm) return;
    event.preventDefault();
    const text = replyForm.querySelector("textarea").value.trim();
    if (!text) {
      replyForm.querySelector("textarea").focus();
      return;
    }

    const comment = comments.find(
      (item) => item.id === replyForm.dataset.commentId,
    );
    if (!comment) return;
    if (!Array.isArray(comment.replies)) comment.replies = [];
    comment.replies.push({
      id: makeId(),
      name: currentUser.name,
      text,
      createdAt: Date.now(),
    });
    const saved = saveDiscussions();
    render();
    setStatus(
      saved ? "Balasan berhasil dikirim." : "Balasan ditampilkan, tetapi gagal disimpan.",
      saved ? "success" : "error",
    );
  });
});
