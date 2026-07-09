document.addEventListener('DOMContentLoaded', () => {

    const tabLogin = document.getElementById('tabLogin');
    const tabSignup = document.getElementById('tabSignup');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginErr = document.getElementById('loginError');
    const signupErr = document.getElementById('signupError');
    const authLoader = document.getElementById('authLoader');

    function showForm(form) {
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        form.classList.add('active');
        if (form === loginForm) tabLogin.classList.add('active');
        else tabSignup.classList.add('active');
        loginErr.textContent = '';
        signupErr.textContent = '';
    }

    tabLogin.addEventListener('click', () => showForm(loginForm));
    tabSignup.addEventListener('click', () => showForm(signupForm));

    // Toggle password visibility
    document.querySelectorAll('.toggle-pass').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });

    function setLoading(loading) {
        document.querySelectorAll('.auth-form').forEach(f => f.style.display = loading ? 'none' : '');
        authLoader.style.display = loading ? 'block' : 'none';
    }

    function handleError(err, el) {
        const msgs = {
            'auth/user-not-found': 'لا يوجد حساب بهذا البريد',
            'auth/wrong-password': 'كلمة المرور غير صحيحة',
            'auth/email-already-in-use': 'البريد الإلكتروني مستخدم مسبقاً',
            'auth/weak-password': 'كلمة المرور يجب أن تكون 6 أحرف على الأقل',
            'auth/invalid-email': 'البريد الإلكتروني غير صحيح',
            'auth/too-many-requests': 'حاول مرة أخرى لاحقاً',
            'auth/popup-closed-by-user': '',
            'auth/cancelled-popup-request': ''
        };
        const code = err.code || '';
        el.textContent = msgs[code] || err.message || 'حدث خطأ، حاول مرة أخرى';
    }

    // Email/Password Login
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const pass = document.getElementById('loginPassword').value;
        if (!email || !pass) { loginErr.textContent = 'يرجى تعبئة جميع الحقول'; return; }
        setLoading(true);
        loginErr.textContent = '';
        try {
            await auth.signInWithEmailAndPassword(email, pass);
            window.location.href = 'account.html';
        } catch (err) {
            handleError(err, loginErr);
            setLoading(false);
        }
    });

    // Email/Password Signup
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const phone = document.getElementById('signupPhone').value.trim();
        const pass = document.getElementById('signupPassword').value;
        if (!name || !email || !pass) { signupErr.textContent = 'يرجى تعبئة الحقول المطلوبة'; return; }
        setLoading(true);
        signupErr.textContent = '';
        try {
            const cred = await auth.createUserWithEmailAndPassword(email, pass);
            await cred.user.updateProfile({ displayName: name });
            // Save phone to Firestore later if needed
            window.location.href = 'account.html';
        } catch (err) {
            handleError(err, signupErr);
            setLoading(false);
        }
    });

    // Google Auth
    async function googleAuth() {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        try {
            setLoading(true);
            await auth.signInWithPopup(provider);
            window.location.href = 'account.html';
        } catch (err) {
            handleError(err, document.querySelector('.auth-form.active #loginError') || document.querySelector('.auth-form.active #signupError'));
            setLoading(false);
        }
    }

    document.getElementById('googleLogin').addEventListener('click', googleAuth);
    document.getElementById('googleSignup').addEventListener('click', googleAuth);

    // Facebook Auth
    async function facebookAuth() {
        const provider = new firebase.auth.FacebookAuthProvider();
        provider.setCustomParameters({ display: 'popup' });
        try {
            setLoading(true);
            await auth.signInWithPopup(provider);
            window.location.href = 'account.html';
        } catch (err) {
            handleError(err, document.querySelector('.auth-form.active #loginError') || document.querySelector('.auth-form.active #signupError'));
            setLoading(false);
        }
    }

    document.getElementById('fbLogin').addEventListener('click', facebookAuth);
    document.getElementById('fbSignup').addEventListener('click', facebookAuth);

    // Forgot password
    document.getElementById('forgotPass').addEventListener('click', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        if (!email) { loginErr.textContent = 'أدخل البريد الإلكتروني أولاً'; return; }
        try {
            await auth.sendPasswordResetEmail(email);
            loginErr.textContent = 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك';
            loginErr.style.color = '#4caf50';
        } catch (err) {
            handleError(err, loginErr);
        }
    });

    // Redirect if already logged in
    auth.onAuthStateChanged(user => {
        if (user) window.location.href = 'account.html';
    });

});
