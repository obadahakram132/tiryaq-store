document.addEventListener('DOMContentLoaded', () => {

    auth.onAuthStateChanged(user => {
        if (!user) {
            window.location.href = 'login.html';
            return;
        }
        // User is signed in
        const name = user.displayName || 'مستخدم';
        const email = user.email || '';
        const initial = name.charAt(0).toUpperCase();

        document.getElementById('accountAvatar').textContent = initial;
        document.getElementById('accountName').textContent = name;
        document.getElementById('accountEmail').textContent = email;
        document.getElementById('profName').value = name;
        document.getElementById('profEmail').value = email;
    });

    // Tabs
    document.querySelectorAll('.atab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.atab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.account-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('tab' + tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1)).classList.add('active');
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', async () => {
        await auth.signOut();
        window.location.href = 'login.html';
    });

    // Save profile (displayName only for now - Firestore would be needed for phone)
    document.getElementById('saveProfile').addEventListener('click', async () => {
        const name = document.getElementById('profName').value.trim();
        if (!name) return;
        try {
            await auth.currentUser.updateProfile({ displayName: name });
            document.getElementById('accountName').textContent = name;
            document.getElementById('profileMsg').textContent = 'تم حفظ التغييرات ✓';
        } catch (err) {
            document.getElementById('profileMsg').textContent = 'حدث خطأ، حاول مرة أخرى';
        }
    });

});
