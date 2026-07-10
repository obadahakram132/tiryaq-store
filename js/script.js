function formatPrice(p) {
    if (p === 0) return 'مجاناً';
    if (Number.isInteger(p)) return p + ' د.أ';
    return p.toFixed(2) + ' د.أ';
}

document.addEventListener('DOMContentLoaded', () => {

    // Loader
    window.addEventListener('load', () => {
        setTimeout(() => document.getElementById('loader').classList.add('hidden'), 400);
    });

    // Render products
    const grid = document.getElementById('productGrid');
    let currentCat = 'all';

    function renderGrid(cat) {
        const filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);
        grid.innerHTML = filtered.map(p => `
            <div class="product-card" data-id="${p.id}">
                <div class="product-card-img">
                    <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div style=\\'padding:80px 20px;color:var(--text2);font-size:13px\\'>${p.name}</div>'">
                </div>
                <div class="product-card-body">
                    <span class="p-cat">${p.cat}</span>
                    <h3>${p.name}</h3>
                    <p class="p-desc">${p.desc}</p>
                    <div class="p-bottom">
                        <span class="p-price">${formatPrice(p.price)}</span>
                        <button class="p-add" data-id="${p.id}" title="أضف للسلة"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    renderGrid('all');

    // Filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCat = btn.dataset.cat;
            renderGrid(currentCat);
        });
    });

    // Product modal
    const prodOverlay = document.getElementById('productOverlay');
    const prodModal = document.getElementById('productModal');
    const prodClose = document.getElementById('productClose');

    function openProductModal(id) {
        const p = products.find(x => x.id === id);
        if (!p) return;
        document.getElementById('productModalInner').innerHTML = `
            <div class="product-modal-img"><img src="${p.image}" alt="${p.name}"></div>
            <div class="product-modal-info">
                <span class="pm-cat">${p.cat}</span>
                <h2>${p.name}</h2>
                <p class="pm-desc">${p.desc}</p>
                <div class="pm-price">${formatPrice(p.price)}</div>
                <button class="btn-primary" onclick="addToCart(${p.id});closeProductModal()"><i class="fas fa-cart-plus"></i> أضف للسلة</button>
            </div>
        `;
        prodOverlay.classList.add('active');
        prodModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    window.closeProductModal = () => {
        prodOverlay.classList.remove('active');
        prodModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    prodOverlay.addEventListener('click', closeProductModal);
    prodClose.addEventListener('click', closeProductModal);

    // Click product card to open modal
    grid.addEventListener('click', e => {
        const card = e.target.closest('.product-card');
        if (!card) return;
        const btn = e.target.closest('.p-add');
        if (btn) {
            e.stopPropagation();
            addToCart(parseInt(btn.dataset.id));
            openCart();
            return;
        }
        openProductModal(parseInt(card.dataset.id));
    });

    // Firebase state
    let currentUser = null;
    let syncing = false;

    auth.onAuthStateChanged(async user => {
        currentUser = user;
        const userBtn = document.querySelector('.cart-trigger[title="حسابي"]');
        if (user) {
            if (userBtn) userBtn.innerHTML = `<i class="fas fa-user-check"></i>`;
            // Load cart from Firestore
            try {
                const doc = await db.collection('carts').doc(user.uid).get();
                if (doc.exists) {
                    const fbCart = doc.data().items || [];
                    if (fbCart.length > 0) {
                        // Merge: keep local items that aren't in FB, add FB items
                        const merged = [...cart];
                        fbCart.forEach(fi => {
                            const ex = merged.find(i => i.id === fi.id);
                            if (ex) ex.qty = Math.max(ex.qty, fi.qty);
                            else merged.push(fi);
                        });
                        cart = merged;
                        saveCart();
                    }
                }
                // Save local cart to FB
                syncing = true;
                await db.collection('carts').doc(user.uid).set({ items: cart });
                syncing = false;
            } catch (e) { syncing = false; }
        } else {
            if (userBtn) userBtn.innerHTML = `<i class="fas fa-user"></i>`;
        }
    });

    // Cart
    let cart = JSON.parse(localStorage.getItem('tiryaq_cart')) || [];
    const cartToggle = document.getElementById('cartToggle');
    const cartOverlay = document.getElementById('drawerOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartClose = document.getElementById('cartClose');
    const cartBody = document.getElementById('cartBody');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartFtr = document.getElementById('cartFooter');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const coOverlay = document.getElementById('checkoutOverlay');
    const coModal = document.getElementById('checkoutModal');
    const coClose = document.getElementById('checkoutClose');

    function saveCart() {
        localStorage.setItem('tiryaq_cart', JSON.stringify(cart));
        updateCartUI();
        if (currentUser && !syncing) {
            db.collection('carts').doc(currentUser.uid).set({ items: cart }).catch(() => {});
        }
    }

    window.addToCart = (id) => {
        const existing = cart.find(i => i.id === id);
        if (existing) existing.qty++;
        else cart.push({ id, qty: 1 });
        saveCart();
    };

    window.changeQty = (idx, delta) => {
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart();
    };

    function updateCartUI() {
        const count = cart.reduce((s, i) => s + i.qty, 0);
        cartCount.textContent = count;
        if (cart.length === 0) {
            cartBody.innerHTML = '<div class="cart-empty"><i class="fas fa-cart-plus"></i><p>السلة فارغة</p></div>';
            cartFtr.style.display = 'none';
            return;
        }
        cartFtr.style.display = 'block';
        let total = 0;
        cartBody.innerHTML = cart.map((item, idx) => {
            const prod = products.find(p => p.id === item.id);
            if (!prod) return '';
            total += prod.price * item.qty;
            return `
                <div class="cart-item">
                    <img src="${prod.image}" alt="${prod.name}">
                    <div class="cart-item-info">
                        <h4>${prod.name}</h4>
                        <div class="ci-price">${formatPrice(prod.price)}</div>
                    </div>
                    <div class="cart-qty">
                        <button onclick="changeQty(${idx}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty(${idx}, 1)">+</button>
                    </div>
                </div>
            `;
        }).join('');
        cartTotal.textContent = formatPrice(total);
    }

    function openCart() {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    cartToggle.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    updateCartUI();

    // Checkout
    checkoutBtn.addEventListener('click', () => {
        closeCart();
        coOverlay.classList.add('active');
        coModal.classList.add('active');
        renderOrderSummary();
    });

    function closeCheckout() {
        coOverlay.classList.remove('active');
        coModal.classList.remove('active');
    }

    coOverlay.addEventListener('click', closeCheckout);
    coClose.addEventListener('click', closeCheckout);

    function renderOrderSummary() {
        const summary = document.getElementById('orderSummary');
        let html = '<h4>ملخص الطلب:</h4>';
        let total = 0;
        cart.forEach(item => {
            const prod = products.find(p => p.id === item.id);
            if (!prod) return;
            total += prod.price * item.qty;
            html += `<div class="si">${prod.name} × ${item.qty} = ${formatPrice(prod.price * item.qty)}</div>`;
        });
        html += `<div class="st">المجموع: ${formatPrice(total)}</div>`;
        summary.innerHTML = html;
    }

    document.getElementById('submitOrder').addEventListener('click', () => {
        const name = document.getElementById('custName').value.trim();
        const phone = document.getElementById('custPhone').value.trim();
        const address = document.getElementById('custAddress').value.trim();
        const notes = document.getElementById('custNotes').value.trim();
        const payment = document.querySelector('input[name="payment"]:checked')?.value || 'غير محدد';

        if (!name || !phone || !address) {
            alert('يرجى تعبئة جميع الحقول المطلوبة');
            return;
        }
        if (!/^0[0-9]{9}$/.test(phone.replace(/\s/g,''))) {
            alert('يرجى إدخال رقم هاتف صحيح (مثال: 0796920333)');
            return;
        }

        let msg = '📋 *طلب جديد من موقع ترياق:*\n\n';
        msg += `👤 *الاسم:* ${name}\n`;
        msg += `📞 *الهاتف:* ${phone}\n`;
        msg += `📍 *العنوان:* ${address}\n`;
        msg += `💳 *الدفع:* ${payment}\n`;
        if (notes) msg += `📝 *ملاحظات:* ${notes}\n`;
        msg += '\n*المنتجات:*\n';
        let total = 0;
        cart.forEach(item => {
            const prod = products.find(p => p.id === item.id);
            if (!prod) return;
            total += prod.price * item.qty;
            msg += `• ${prod.name} × ${item.qty} = ${formatPrice(prod.price * item.qty)}\n`;
        });
        msg += `\n💰 *المجموع:* ${formatPrice(total)}`;

        // Save order to Firestore if logged in
        if (currentUser) {
            db.collection('orders').add({
                userId: currentUser.uid,
                name, phone, address, notes, payment,
                items: cart,
                total,
                createdAt: new Date().toISOString()
            }).catch(() => {});
        }

        const encoded = encodeURIComponent(msg);
        window.open(`https://wa.me/962796920333?text=${encoded}`, '_blank');

        cart = [];
        saveCart();
        resetForm();
        closeCheckout();
    });

    function resetForm() {
        document.getElementById('custName').value = '';
        document.getElementById('custPhone').value = '';
        document.getElementById('custAddress').value = '';
        document.getElementById('custNotes').value = '';
    }

    // Navbar scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // Mobile menu
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            const top = s.offsetTop - 150;
            if (window.scrollY >= top) current = s.getAttribute('id');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    });

});
