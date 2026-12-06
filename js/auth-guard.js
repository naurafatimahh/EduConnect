(function () {
    'use strict';

    var USERS_KEY = 'educonnectUsers';
    var CURRENT_USER_KEY = 'educonnectCurrentUser';
    var LEGACY_SESSION_KEY = 'educonnectSession';
    var root = window.location.pathname.indexOf('/pages/') !== -1 ? '../' : '';
    var loginUrl = root + 'pages/login.html';

    function readJSON(storage, key, fallback) {
        try {
            return JSON.parse(storage.getItem(key) || 'null') || fallback;
        } catch (e) {
            return fallback;
        }
    }

    function createId(users) {
        var id;
        do {
            id = 'user-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        } while (users.some(function (user) { return user.id === id; }));
        return id;
    }

    function readUsers() {
        try {
            var raw = localStorage.getItem(USERS_KEY);
            var users = raw ? JSON.parse(raw) : [];
            var changed = false;
            var usedIds = {};
            if (!Array.isArray(users)) return null;
            users.forEach(function (user) {
                if (!user || typeof user !== 'object' || typeof user.email !== 'string') {
                    throw new Error('Invalid account data');
                }
                if (!user.id || usedIds[user.id]) {
                    user.id = createId(users);
                    changed = true;
                }
                usedIds[user.id] = true;
            });
            if (changed) localStorage.setItem(USERS_KEY, JSON.stringify(users));
            return users;
        } catch (e) {
            return null;
        }
    }

    var users = readUsers();
    var currentId = '';
    try {
        currentId = localStorage.getItem(CURRENT_USER_KEY) || '';
    } catch (e) {
        currentId = '';
    }

    if (!currentId && users) {
        var legacySession = readJSON(localStorage, LEGACY_SESSION_KEY, null) ||
            readJSON(sessionStorage, LEGACY_SESSION_KEY, null);
        if (legacySession && legacySession.email) {
            var legacyUser = users.filter(function (user) {
                return user.email.toLowerCase() === String(legacySession.email).toLowerCase();
            })[0];
            if (legacyUser) {
                currentId = legacyUser.id;
                try {
                    localStorage.setItem(CURRENT_USER_KEY, currentId);
                    localStorage.removeItem(LEGACY_SESSION_KEY);
                    sessionStorage.removeItem(LEGACY_SESSION_KEY);
                } catch (e) {
                    currentId = '';
                }
            }
        }
    }

    var currentUser = users && users.filter(function (user) {
        return user.id === currentId;
    })[0];

    if (!currentUser) {
        document.documentElement.style.visibility = 'hidden';
        window.location.replace(loginUrl);
        return;
    }

    function logout(event) {
        event.preventDefault();
        try {
            localStorage.removeItem(CURRENT_USER_KEY);
            localStorage.removeItem(LEGACY_SESSION_KEY);
            sessionStorage.removeItem(LEGACY_SESSION_KEY);
        } catch (e) {
            window.alert('Logout gagal. Coba muat ulang halaman.');
            return;
        }
        window.location.href = loginUrl;
    }

    document.addEventListener('DOMContentLoaded', function () {
        var menu = document.querySelector('.dropdown-menu');
        if (!menu) return;

        var header = menu.querySelector('.dropdown-header');
        if (header) header.textContent = currentUser.fullName || currentUser.name || 'Akun EduConnect';

        var loginLink = menu.querySelector('a[href$="login.html"]');
        var signupLink = menu.querySelector('a[href$="signup.html"]');
        if (signupLink && signupLink.parentElement) signupLink.parentElement.remove();
        if (loginLink) {
            loginLink.setAttribute('href', '#');
            loginLink.innerHTML = '<i class="bi bi-box-arrow-right text-primary"></i> Keluar';
            loginLink.addEventListener('click', logout);
        }
    });
})();
