(function () {
    'use strict';

    var USERS_KEY = 'educonnectUsers';
    var CURRENT_USER_KEY = 'educonnectCurrentUser';
    var LEGACY_SESSION_KEY = 'educonnectSession';
    var HOME_URL = '../index.html';

    function createId(users) {
        var id;
        do {
            id = 'user-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        } while (users.some(function (user) { return user.id === id; }));
        return id;
    }

    function readAccounts() {
        try {
            var raw = localStorage.getItem(USERS_KEY);
            var users = raw ? JSON.parse(raw) : [];
            var changed = false;
            if (!Array.isArray(users)) {
                return { users: null, error: 'Data akun rusak. Hapus data situs atau coba lagi.' };
            }

            var usedIds = {};
            users.forEach(function (user) {
                if (!user || typeof user !== 'object' || typeof user.email !== 'string' ||
                    typeof user.password !== 'string') {
                    throw new Error('Invalid account data');
                }
                if (!user.id || usedIds[user.id]) {
                    user.id = createId(users);
                    changed = true;
                }
                usedIds[user.id] = true;
                var normalizedEmail = user.email.trim().toLowerCase();
                if (user.email !== normalizedEmail) changed = true;
                user.email = normalizedEmail;
                if (!user.fullName && user.name) {
                    user.fullName = user.name;
                    changed = true;
                }
                if (!user.fullName) {
                    throw new Error('Missing account name');
                }
                if (user.name !== user.fullName) {
                    user.name = user.fullName;
                    changed = true;
                }
                if (!user.username) {
                    user.username = user.email.split('@')[0];
                    changed = true;
                }
                if (user.level === 'smp') {
                    user.level = 'SMP';
                    changed = true;
                } else if (user.level === 'sma_smk') {
                    user.level = 'SMA/SMK';
                    changed = true;
                }
                ['schoolClass', 'school', 'bio', 'photo'].forEach(function (field) {
                    if (typeof user[field] !== 'string') {
                        user[field] = '';
                        changed = true;
                    }
                });
                if (!user.createdAt) {
                    user.createdAt = Date.now();
                    changed = true;
                }
            });

            var legacyProfile = null;
            try {
                legacyProfile = JSON.parse(localStorage.getItem('educonnectFigmaProfile') || 'null');
            } catch (e) {
                legacyProfile = null;
            }
            if (legacyProfile && typeof legacyProfile.email === 'string') {
                var matchingUser = users.filter(function (user) {
                    return user.email === legacyProfile.email.trim().toLowerCase();
                })[0];
                if (matchingUser) {
                    ['username', 'schoolClass', 'school', 'bio', 'photo'].forEach(function (field) {
                        if (!matchingUser[field] && typeof legacyProfile[field] === 'string' &&
                            legacyProfile[field]) {
                            matchingUser[field] = legacyProfile[field];
                            changed = true;
                        }
                    });
                    if (!matchingUser.level && legacyProfile.level) {
                        matchingUser.level = legacyProfile.level;
                        changed = true;
                    }
                }
            }

            if (changed) localStorage.setItem(USERS_KEY, JSON.stringify(users));
            return { users: users, error: null };
        } catch (e) {
            return { users: null, error: 'Data akun tidak dapat dibaca atau disimpan.' };
        }
    }

    function saveAccounts(users) {
        try {
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
            return true;
        } catch (e) {
            return false;
        }
    }

    function getCurrentUserId() {
        try {
            return localStorage.getItem(CURRENT_USER_KEY) || '';
        } catch (e) {
            return '';
        }
    }

    function getCurrentUser() {
        var result = readAccounts();
        if (!result.users) return null;
        var id = getCurrentUserId();
        return result.users.filter(function (user) { return user.id === id; })[0] || null;
    }

    function setCurrentUser(id) {
        try {
            localStorage.setItem(CURRENT_USER_KEY, id);
            localStorage.removeItem(LEGACY_SESSION_KEY);
            sessionStorage.removeItem(LEGACY_SESSION_KEY);
            return true;
        } catch (e) {
            return false;
        }
    }

    function levelLabel(level) {
        return level === 'smp' ? 'SMP' : 'SMA/SMK';
    }

    window.EduConnectAuth = {
        readAccounts: readAccounts,
        saveAccounts: saveAccounts,
        getCurrentUser: getCurrentUser,
        getCurrentUserId: getCurrentUserId,
        setCurrentUser: setCurrentUser,
        getAccountStorageKey: function (key, id) { return key + ':' + id; }
    };

    var alertBox = document.getElementById('authAlert');

    function showAlert(type, message) {
        if (!alertBox) return;
        var icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill';
        alertBox.className = 'auth-alert-notification ' +
            (type === 'success' ? 'alert-success-custom' : 'alert-danger-custom');
        alertBox.innerHTML = '<i class="bi ' + icon + '"></i><span></span>';
        alertBox.lastChild.textContent = message;
    }

    function hideAlert() {
        if (!alertBox) return;
        alertBox.className = 'auth-alert-notification';
        alertBox.innerHTML = '';
    }

    function setInvalid(input, isInvalid) {
        input.classList.toggle('is-invalid', isInvalid);
        if (!isInvalid) input.classList.remove('is-valid');
    }

    function isEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function setLoading(button, loading, idleText) {
        button.disabled = loading;
        button.textContent = loading ? 'Memproses...' : idleText;
    }

    function goHome() {
        window.location.href = HOME_URL;
    }

    if ((document.getElementById('loginForm') || document.getElementById('signupForm')) &&
        getCurrentUser()) {
        window.location.replace(HOME_URL);
        return;
    }

    document.querySelectorAll('.auth-toggle-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var input = document.getElementById(btn.dataset.target);
            if (!input) return;
            var show = input.type === 'password';
            input.type = show ? 'text' : 'password';
            btn.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
            var icon = btn.querySelector('i');
            if (icon) icon.className = show ? 'bi bi-eye-slash' : 'bi bi-eye';
        });
    });

    document.querySelectorAll('.auth-control').forEach(function (input) {
        input.addEventListener('input', function () {
            setInvalid(input, false);
            hideAlert();
        });
        input.addEventListener('change', function () {
            setInvalid(input, false);
        });
    });

    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        var loginEmail = document.getElementById('loginEmail');
        var loginPassword = document.getElementById('loginPassword');
        var rememberMe = document.getElementById('rememberMe');
        var loginBtn = document.getElementById('loginSubmitBtn');
        var googleBtn = document.getElementById('googleSignInBtn');

        loginForm.addEventListener('submit', function (event) {
            event.preventDefault();
            hideAlert();

            var email = loginEmail.value.trim().toLowerCase();
            var password = loginPassword.value;
            var ok = true;

            if (!isEmail(email)) { setInvalid(loginEmail, true); ok = false; }
            if (!password) { setInvalid(loginPassword, true); ok = false; }
            if (!ok) {
                showAlert('error', 'Email atau password belum diisi dengan benar.');
                return;
            }

            var accounts = readAccounts();
            if (!accounts.users) {
                showAlert('error', accounts.error);
                return;
            }
            var user = accounts.users.filter(function (u) { return u.email === email; })[0];
            if (!user) {
                setInvalid(loginEmail, true);
                showAlert('error', 'Akun dengan email ini belum terdaftar. Silakan daftar dulu.');
                return;
            }
            if (user.password !== password) {
                setInvalid(loginPassword, true);
                showAlert('error', 'Password salah. Coba lagi.');
                return;
            }

            if (!setCurrentUser(user.id)) {
                showAlert('error', 'Sesi masuk tidak dapat disimpan di browser ini.');
                return;
            }
            setLoading(loginBtn, true, 'Masuk');
            showAlert('success', 'Berhasil masuk! Mengarahkan ke dashboard...');
            setTimeout(goHome, 700);
        });

        if (googleBtn) {
            googleBtn.addEventListener('click', function () {
                showAlert('error', 'Masuk dengan Google belum tersedia. Gunakan email dan password.');
            });
        }
    }

    var signupForm = document.getElementById('signupForm');
    if (signupForm) {
        var signupName = document.getElementById('signupName');
        var signupEmail = document.getElementById('signupEmail');
        var signupLevel = document.getElementById('signupLevel');
        var signupPassword = document.getElementById('signupPassword');
        var signupConfirm = document.getElementById('signupConfirmPassword');
        var confirmFeedback = document.getElementById('confirmPasswordFeedback');
        var signupBtn = document.getElementById('signupSubmitBtn');

        function checkConfirm(showWhenEmpty) {
            if (!confirmFeedback) return true;
            confirmFeedback.className = 'auth-feedback-msg';
            confirmFeedback.textContent = '';
            if (!signupConfirm.value) return !showWhenEmpty;

            if (signupConfirm.value !== signupPassword.value) {
                confirmFeedback.className = 'auth-feedback-msg show-error';
                confirmFeedback.textContent = 'Password tidak sama.';
                signupConfirm.classList.add('is-invalid');
                signupConfirm.classList.remove('is-valid');
                return false;
            }
            confirmFeedback.className = 'auth-feedback-msg show-success';
            confirmFeedback.textContent = 'Password cocok.';
            signupConfirm.classList.remove('is-invalid');
            signupConfirm.classList.add('is-valid');
            return true;
        }

        signupConfirm.addEventListener('input', function () { checkConfirm(false); });
        signupPassword.addEventListener('input', function () {
            if (signupConfirm.value) checkConfirm(false);
        });

        signupForm.addEventListener('submit', function (event) {
            event.preventDefault();
            hideAlert();

            var fullName = signupName.value.trim();
            var email = signupEmail.value.trim().toLowerCase();
            var level = signupLevel.value;
            var password = signupPassword.value;
            var ok = true;

            if (fullName.length < 2) { setInvalid(signupName, true); ok = false; }
            if (!isEmail(email)) { setInvalid(signupEmail, true); ok = false; }
            if (!level) { setInvalid(signupLevel, true); ok = false; }
            if (password.length < 6) { setInvalid(signupPassword, true); ok = false; }
            if (!signupConfirm.value || signupConfirm.value !== password) {
                setInvalid(signupConfirm, true);
                confirmFeedback.className = 'auth-feedback-msg show-error';
                confirmFeedback.textContent = signupConfirm.value
                    ? 'Password tidak sama.'
                    : 'Konfirmasi password wajib diisi.';
                ok = false;
            }

            if (!ok) {
                showAlert('error', 'Periksa lagi data yang kamu isi. Password minimal 6 karakter.');
                return;
            }

            var accounts = readAccounts();
            if (!accounts.users) {
                showAlert('error', accounts.error);
                return;
            }
            var users = accounts.users;
            var exists = users.some(function (u) { return u.email === email; });
            if (exists) {
                setInvalid(signupEmail, true);
                showAlert('error', 'Email ini sudah terdaftar. Silakan masuk.');
                return;
            }

            var user = {
                id: createId(users),
                fullName: fullName,
                name: fullName,
                email: email,
                level: levelLabel(level),
                password: password,
                username: email.split('@')[0],
                schoolClass: '',
                school: '',
                bio: '',
                photo: '',
                createdAt: Date.now()
            };
            users.push(user);
            if (!saveAccounts(users)) {
                showAlert('error', 'Akun gagal disimpan. Periksa penyimpanan browser lalu coba lagi.');
                return;
            }
            if (!setCurrentUser(user.id)) {
                showAlert('error', 'Akun tersimpan, tetapi sesi masuk gagal disimpan. Silakan masuk.');
                return;
            }
            setLoading(signupBtn, true, 'Daftar');
            showAlert('success', 'Akun berhasil dibuat! Mengarahkan ke dashboard...');
            setTimeout(goHome, 800);
        });
    }
})();