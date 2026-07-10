function formatPrice(p) {
    if (Number.isInteger(p)) return p + ' د.أ';
    return p.toFixed(2) + ' د.أ';
}

document.addEventListener('DOMContentLoaded', () => {

    auth.onAuthStateChanged(async user => {
        if (!user) {
            window.location.href = 'login.html';
            return;
        }
        const name = user.displayName || 'مستخدم';
        const email = user.email || '';
        const initial = name.charAt(0).toUpperCase();

        document.getElementById('accountAvatar').textContent = initial;
        document.getElementById('accountName').textContent = name;
        document.getElementById('accountEmail').textContent = email;
        document.getElementById('profName').value = name;
        document.getElementById('profEmail').value = email;

        // Load orders
        loadOrders(user.uid);
    });

    async function loadOrders(uid) {
        try {
            const snap = await db.collection('orders')
                .where('userId', '==', uid)
                .orderBy('createdAt', 'desc')
                .get();

            const emptyEl = document.getElementById('ordersEmpty');
            const listEl = document.getElementById('ordersList');

            if (snap.empty) {
                emptyEl.style.display = 'block';
                listEl.style.display = 'none';
                return;
            }

            emptyEl.style.display = 'none';
            listEl.style.display = 'block';
            listEl.innerHTML = snap.docs.map(doc => {
                const o = doc.data();
                const date = new Date(o.createdAt).toLocaleDateString('ar-JO');
                return `
                    <div class="order-card">
                        <div class="order-head">
                            <span class="order-id">#${doc.id.slice(0,6)}</span>
                            <span class="order-date">${date}</span>
                            <span class="order-pay">${o.payment || 'غير محدد'}</span>
                        </div>
                        <div class="order-items">${o.items.map(i => {
                            const p = products.find(x => x.id === i.id);
                            return `<span>${p ? p.name : 'منتج'} × ${i.qty}</span>`;
                        }).join('')}</div>
                        <div class="order-total">المجموع: ${formatPrice(o.total)}</div>
                    </div>
                `;
            }).join('');
        } catch (e) {
            console.log('Orders load error (will work after first order)');
        }
    }

    // Tabs
    document.querySelectorAll('.atab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.atab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.account-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const key = tab.dataset.tab;
            document.getElementById('tab' + key.charAt(0).toUpperCase() + key.slice(1)).classList.add('active');
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', async () => {
        await auth.signOut();
        window.location.href = 'login.html';
    });

    // Save profile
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
