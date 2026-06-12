/* ==========================================================================
   MAIN.JS - متجر موسيقاتي (MOSIQATI)
   البرمجة التفاعلية للوحدة السابعة - BTEC Level 2
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // تهيئة الوظائف العامة
    initHeaderScroll();
    initMobileMenu();
    initCart();
    initProductModal();

    // تهيئة الوظائف حسب الصفحة الحالية
    if (document.getElementById('promo-canvas')) {
        initCanvasAnimation();
        initShopFilters();
    }

    if (document.getElementById('gift-card-preview')) {
        initGiftCustomizer();
    }

    if (document.getElementById('countdown-days')) {
        initCountdownTimer();
    }

    if (document.getElementById('contact-form')) {
        initContactForm();
    }
});

/* ==========================================================================
   1. الهيدر والقائمة المتنقلة
   ========================================================================== */
function initHeaderScroll() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

function initMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            toggleBtn.classList.toggle('fa-bars');
            toggleBtn.classList.toggle('fa-times');
        });

        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                toggleBtn.classList.add('fa-bars');
                toggleBtn.classList.remove('fa-times');
            });
        });
    }
}

/* ==========================================================================
   2. سلة التسوق التفاعلية
   ========================================================================== */
let cartItems = JSON.parse(localStorage.getItem('mosiqati_cart')) || [];

function initCart() {
    const cartBtn = document.querySelector('.cart-icon-btn');
    const closeCartBtn = document.querySelector('.close-cart-btn');
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-overlay');
    const checkoutBtn = document.querySelector('.checkout-btn');

    if (cartBtn && cartDrawer && cartOverlay) {
        cartBtn.addEventListener('click', () => {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
        });

        const closeCart = () => {
            cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
        };

        if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
        cartOverlay.addEventListener('click', closeCart);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cartItems.length === 0) {
                alert('سلة التسوق فارغة حالياً!');
                return;
            }
            alert('شكراً لطلبك من متجر موسيقاتي! سيقوم فريق المبيعات بالتواصل معك فوراً لتأكيد طلبك وتنسيق التوصيل في الأردن.');
            cartItems = [];
            updateCartUI();
            localStorage.setItem('mosiqati_cart', JSON.stringify(cartItems));
            document.querySelector('.close-cart-btn').click();
        });
    }

    updateCartUI();
}

function addToCart(productId, name, price, img) {
    const existingItem = cartItems.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            id: productId,
            name: name,
            price: parseFloat(price),
            image: img,
            quantity: 1
        });
    }
    updateCartUI();
    localStorage.setItem('mosiqati_cart', JSON.stringify(cartItems));

    // فتح السلة تلقائياً عند إضافة منتج لتأكيد الإضافة
    const cartDrawer = document.querySelector('.cart-drawer');
    const cartOverlay = document.querySelector('.cart-overlay');
    if (cartDrawer && cartOverlay) {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
    }
}

function removeFromCart(productId) {
    cartItems = cartItems.filter(item => item.id !== productId);
    updateCartUI();
    localStorage.setItem('mosiqati_cart', JSON.stringify(cartItems));
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItemsList = document.querySelector('.cart-items-list');
    const cartTotalVal = document.querySelector('.cart-total-price');

    if (cartCount) {
        const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);
        cartCount.textContent = totalQty;
    }

    if (cartItemsList) {
        cartItemsList.innerHTML = '';
        if (cartItems.length === 0) {
            cartItemsList.innerHTML = '<div class="cart-empty-msg"><i class="fas fa-shopping-basket" style="font-size: 2.5rem; color: var(--border-color); display: block; margin-bottom: 15px;"></i>السلة فارغة. ابدأ بإضافة آلاتك المفضلة!</div>';
        } else {
            cartItems.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${item.price} د.أ × ${item.quantity}</div>
                    </div>
                    <i class="fas fa-trash-alt cart-item-remove" onclick="removeFromCart('${item.id}')"></i>
                `;
                cartItemsList.appendChild(itemEl);
            });
        }
    }

    if (cartTotalVal) {
        const totalSum = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        cartTotalVal.textContent = totalSum.toFixed(2) + ' د.أ';
    }
}

// جعل دالة حذف العناصر عامة النطاق ليتم استدعاؤها من الـ HTML
window.removeFromCart = removeFromCart;

/* ==========================================================================
   3. تفاصيل المنتج المنبثقة (Product Modal)
   ========================================================================== */
function initProductModal() {
    const modal = document.querySelector('.modal');
    const closeModalBtn = document.querySelector('.close-modal-btn');

    if (modal && closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        // إغلاق النافذة عند الضغط خارجها
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
}

function showProductDetails(id, name, price, img, category, desc) {
    const modal = document.querySelector('.modal');
    if (!modal) return;

    modal.querySelector('.modal-title').textContent = name;
    modal.querySelector('.modal-desc').textContent = desc;
    modal.querySelector('.modal-img-side img').src = img;
    modal.querySelector('.modal-img-side img').alt = name;
    modal.querySelector('.modal-info-side .product-category').textContent = category;
    modal.querySelector('.modal-info-side .product-price').innerHTML = price + ' د.أ';

    // زر الإضافة للسلة داخل المودال
    const modalFooter = modal.querySelector('.modal-footer');
    modalFooter.innerHTML = `
        <button class="btn btn-primary" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 10px;" onclick="addToCart('${id}', '${name}', '${price}', '${img}'); document.querySelector('.close-modal-btn').click();">
            <i class="fas fa-shopping-cart"></i> إضافة إلى السلة
        </button>
    `;

    modal.classList.add('active');
}
window.showProductDetails = showProductDetails;
window.addToCart = addToCart;

/* ==========================================================================
   4. تصفية وبحث وفرز المنتجات (Shop Logic)
   ========================================================================== */
const allProducts = [
    { id: 'oud-1', name: 'عود شامي احترافي رفيع', price: 280, originalPrice: 350, category: 'oud', rating: 5, img: 'images/OUD.jpg', desc: 'عود شامي مصنوع يدوياً من خشب الجوز والزان الفاخر، يعطي صوتاً دافئاً وعميقاً لعشاق التقاسيم الشرقية. يأتي مع حقيبة مبطنة ومجموعة ريش وأوتار إضافية.' },
    { id: 'guitar-1', name: 'جيتار كلاسيكي ياماها C40', price: 95, originalPrice: null, category: 'guitar', rating: 4, img: 'images/GUITAR.jpg', desc: 'جيتار ياماها C40 الأصلي، يعتبر الخيار الأفضل للمبتدئين والطلاب في المعاهد الموسيقية في الأردن. خفيف الوزن، متين، ونغمات متناسقة ونقية.' },
    { id: 'piano-1', name: 'بيانو ديجيتال رولاند FP-10', price: 490, originalPrice: 550, category: 'piano', rating: 5, img: 'images/PIANO.jpg', desc: 'بيانو ديجيتال احترافي بـ 88 مفتاحاً بملمس البيانو الأكوستيك الحقيقي. يحتوي على ميزات الاتصال بالبلوتوث وتطبيقات الهواتف الذكية للتعلم والممارسة.' },
    { id: 'drums-1', name: 'طقم درمز صوتي احترافي Pearl', price: 650, originalPrice: 750, category: 'drums', rating: 5, img: 'images/Drums.jpg', desc: 'طقم درمز صوتي كامل مكون من 5 قطع مع السناير والصنجات والقواعد المعدنية الصلبة. خيار مثالي للاستوديوهات والحفلات الحية.' },
    { id: 'studio-1', name: 'ميكروفون كوندنسر Focusrite Solo', price: 170, originalPrice: null, category: 'studio', rating: 4, img: 'images/Studio Equipment.jpg', desc: 'باقة الاستوديو المنزلي المتكاملة مع كرت الصوت Scarlett Solo وميكروفون كوندنسر عالي الحساسية وسماعات استوديو مغلقة للحصول على تسجيلات غنائية وموسيقية نقية.' },
    { id: 'violin-1', name: 'كمان خشبي احترافي 4/4', price: 120, originalPrice: 150, category: 'violin', rating: 4, img: 'images/Violin.jpg', desc: 'كمان مصنوع من خشب الصنوبر الفاخر مع ظهر وجوانب من خشب القيقب المقلم. صوت رنان وتصميم تقليدي أنيق يناسب العازفين المتوسطين والمتقدمين.' }
];

function initShopFilters() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    const categoryCheckboxes = document.querySelectorAll('.category-filter');
    const productsGrid = document.querySelector('.products-grid');

    if (!productsGrid) return;

    const filterProducts = () => {
        let filtered = [...allProducts];

        // 1. تصفية حسب البحث
        if (searchInput && searchInput.value.trim() !== '') {
            const query = searchInput.value.toLowerCase();
            filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query));
        }

        // 2. تصفية حسب التصنيفات المختارة
        const activeCategories = Array.from(categoryCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        if (activeCategories.length > 0) {
            filtered = filtered.filter(p => activeCategories.includes(p.category));
        }

        // 3. تصفية حسب السعر
        if (priceRange) {
            const maxPrice = parseFloat(priceRange.value);
            filtered = filtered.filter(p => p.price <= maxPrice);
            if (priceValue) priceValue.textContent = maxPrice + ' د.أ';
        }

        // 4. الفرز والتصنيف
        if (sortSelect) {
            const sortBy = sortSelect.value;
            if (sortBy === 'low-to-high') {
                filtered.sort((a, b) => a.price - b.price);
            } else if (sortBy === 'high-to-low') {
                filtered.sort((a, b) => b.price - a.price);
            } else if (sortBy === 'popular') {
                filtered.sort((a, b) => b.rating - a.rating);
            }
        }

        renderProducts(filtered);
    };

    // إضافة المستمعين للأحداث
    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (sortSelect) sortSelect.addEventListener('change', filterProducts);
    if (priceRange) priceRange.addEventListener('input', filterProducts);
    categoryCheckboxes.forEach(cb => cb.addEventListener('change', filterProducts));

    // تشغيل التصفية لأول مرة
    filterProducts();
}

function renderProducts(productsList) {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';
    if (productsList.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px; color: var(--text-muted);"><i class="fas fa-music" style="font-size: 3rem; margin-bottom: 15px; color: var(--border-color);"></i><br>عذراً، لا توجد آلات موسيقية تطابق خيارات البحث الحالية.</div>';
        return;
    }

    productsList.forEach(product => {
        const ratingStars = Array(5).fill(0).map((_, i) => 
            `<i class="${i < product.rating ? 'fas' : 'far'} fa-star"></i>`
        ).join('');

        const discountBadge = product.originalPrice ? 
            `<span class="product-discount-badge">تخفيض ${Math.round((1 - product.price/product.originalPrice)*100)}%</span>` : '';

        const originalPriceHTML = product.originalPrice ? 
            `<span>${product.originalPrice} د.أ</span>` : '';

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-wrapper" onclick="showProductDetails('${product.id}', '${product.name}', '${product.price}', '${product.img}', '${product.category}', '${product.desc}')" style="cursor: pointer;">
                ${discountBadge}
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="product-details">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name" onclick="showProductDetails('${product.id}', '${product.name}', '${product.price}', '${product.img}', '${product.category}', '${product.desc}')" style="cursor: pointer;">${product.name}</h3>
                <div class="product-rating">
                    ${ratingStars}
                </div>
                <div class="product-footer">
                    <div class="product-price">${product.price} د.أ ${originalPriceHTML}</div>
                    <button class="add-to-cart-btn" onclick="addToCart('${product.id}', '${product.name}', '${product.price}', '${product.img}')"><i class="fas fa-shopping-cart"></i></button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

/* ==========================================================================
   5. الرسوم المتحركة التفاعلية - Canvas Animation
   ========================================================================== */
function initCanvasAnimation() {
    const canvas = document.getElementById('promo-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.parentElement.clientWidth;
    let height = canvas.height = canvas.parentElement.clientHeight || 250;

    // إعادة الضبط عند تغيير حجم النافذة
    window.addEventListener('resize', () => {
        if (canvas.parentElement) {
            width = canvas.width = canvas.parentElement.clientWidth;
            height = canvas.height = canvas.parentElement.clientHeight || 250;
        }
    });

    const particles = [];
    const notes = ['♩', '♪', '♫', '♬', '𝄞', '𝄢'];
    const colors = ['#d4a373', '#e5c158', '#fefae0', '#ccd5ae'];

    class MusicalParticle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 20 + 12;
            this.symbol = notes[Math.floor(Math.random() * notes.length)];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * -2 - 1.5; // ترتفع للأعلى
            this.alpha = 1;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = Math.random() * 0.05 - 0.025;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= 0.008; // تلاشي تدريجي
            this.rotation += this.rotSpeed;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.font = `${this.size}px Cairo`;
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 15;
            ctx.shadowColor = this.color;
            ctx.fillText(this.symbol, 0, 0);
            ctx.restore();
        }
    }

    // توليد نبضات equalizer في الخلفية
    let waveCount = 40;
    const waveHeights = Array(waveCount).fill(0);

    // تفاعل الماوس
    let mouse = { x: null, y: null };
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;

        // توليد نوتة جديدة عند تحريك الماوس
        if (Math.random() < 0.3) {
            particles.push(new MusicalParticle(mouse.x, mouse.y));
        }
    });

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // انفجار من النوتات الموسيقية عند النقر
        for (let i = 0; i < 12; i++) {
            const p = new MusicalParticle(clickX, clickY);
            p.speedY = Math.random() * 6 - 3;
            p.speedX = Math.random() * 6 - 3;
            particles.push(p);
        }
    });

    // توليد نوتات عشوائية من الأسفل بشكل مستمر
    let spawnTimer = 0;

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // رسم موجات متذبذبة تمثل الموسيقى (Equalizer)
        const barWidth = width / waveCount;
        ctx.shadowBlur = 0;
        for (let i = 0; i < waveCount; i++) {
            // تذبذب عشوائي
            const targetHeight = Math.random() * (height * 0.7);
            waveHeights[i] += (targetHeight - waveHeights[i]) * 0.15;

            // تحديد اللون بتدرج
            const grad = ctx.createLinearGradient(0, height, 0, height - waveHeights[i]);
            grad.addColorStop(0, 'rgba(15, 12, 8, 0)');
            grad.addColorStop(0.5, 'rgba(212, 163, 115, 0.4)');
            grad.addColorStop(1, 'rgba(229, 193, 88, 0.8)');

            ctx.fillStyle = grad;
            ctx.fillRect(i * barWidth, height - waveHeights[i], barWidth - 3, waveHeights[i]);
        }

        // توليد عشوائي تلقائي
        spawnTimer++;
        if (spawnTimer % 20 === 0) {
            particles.push(new MusicalParticle(Math.random() * width, height - 10));
        }

        // رسم وتحديث جزيئات النوتات
        for (let i = particles.length - 1; i >= 0; i--) {
            particles[i].update();
            particles[i].draw();

            if (particles[i].alpha <= 0) {
                particles.splice(i, 1);
            }
        }

        // كتابة نص ترويجي متوهج
        ctx.fillStyle = '#fefae0';
        ctx.font = 'bold 20px Cairo';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#e5c158';
        ctx.fillText('تفاعل مع الألحان الموسيقية! حرّك الماوس أو انقر هنا', width / 2, 40);

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   6. تخصيص بطاقة الهدايا (Gifts Live Customizer)
   ========================================================================== */
function initGiftCustomizer() {
    const fromInput = document.getElementById('gift-from');
    const toInput = document.getElementById('gift-to');
    const valueSelect = document.getElementById('gift-value');
    const messageInput = document.getElementById('gift-msg');
    const themeSelect = document.getElementById('gift-theme');
    const previewCard = document.getElementById('gift-card-preview');

    const updatePreview = () => {
        if (!previewCard) return;

        // تحديث النصوص
        const toVal = toInput ? toInput.value.trim() : '';
        const fromVal = fromInput ? fromInput.value.trim() : '';
        const valVal = valueSelect ? valueSelect.value : '25';
        const msgVal = messageInput ? messageInput.value.trim() : '';

        previewCard.querySelector('.to-name').textContent = toVal || 'اسم المستلم';
        previewCard.querySelector('.from-name').textContent = fromVal || 'اسم المرسل';
        previewCard.querySelector('.gift-card-value').textContent = valVal + ' د.أ';
        previewCard.querySelector('.gift-msg-text').textContent = msgVal || 'رسالتك الموسيقية الخاصة ستظهر هنا...';

        // تحديث المظهر
        if (themeSelect) {
            previewCard.className = 'gift-card-preview theme-' + themeSelect.value;
        }
    };

    if (fromInput) fromInput.addEventListener('input', updatePreview);
    if (toInput) toInput.addEventListener('input', updatePreview);
    if (valueSelect) valueSelect.addEventListener('change', updatePreview);
    if (messageInput) messageInput.addEventListener('input', updatePreview);
    if (themeSelect) themeSelect.addEventListener('change', updatePreview);

    const giftFormSubmit = document.getElementById('gift-submit-btn');
    if (giftFormSubmit) {
        giftFormSubmit.addEventListener('click', () => {
            const toVal = toInput ? toInput.value.trim() : '';
            const fromVal = fromInput ? fromInput.value.trim() : '';
            if (!toVal || !fromVal) {
                alert('الرجاء تعبئة اسم المرسل واسم المستلم أولاً!');
                return;
            }
            alert(`تم تصميم كرت الهدية بنجاح! تم حفظ الكرت بقيمة ${valueSelect.value} د.أ وإضافته لسلة المشتريات.`);
            addToCart('gift-card-' + Date.now(), `بطاقة هدية موسيقية من ${fromVal} إلى ${toVal}`, valueSelect.value, 'https://images.pexels.com/photos/1627936/pexels-photo-1627936.jpeg?auto=compress&cs=tinysrgb&w=600');
        });
    }

    updatePreview();
}

/* ==========================================================================
   7. العداد التنازلي للعروض (Countdown Timer)
   ========================================================================== */
function initCountdownTimer() {
    // تعيين الموعد النهائي (بعد 3 أيام من وقت التشغيل الحالي لإبقائه حياً دائماً)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);

    const countdown = () => {
        const now = new Date().getTime();
        const difference = targetDate - now;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('countdown-days');
        const hoursEl = document.getElementById('countdown-hours');
        const minsEl = document.getElementById('countdown-mins');
        const secsEl = document.getElementById('countdown-secs');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
        if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');

        if (difference < 0) {
            clearInterval(timerInterval);
            if (daysEl) daysEl.textContent = "00";
            if (hoursEl) hoursEl.textContent = "00";
            if (minsEl) minsEl.textContent = "00";
            if (secsEl) secsEl.textContent = "00";
        }
    };

    const timerInterval = setInterval(countdown, 1000);
    countdown();
}

/* ==========================================================================
   8. نموذج الاتصال والتأكيد (Contact Form Validation)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const alertBox = document.getElementById('form-alert');

    if (form && alertBox) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const msg = document.getElementById('contact-message').value.trim();

            if (!name || !email || !subject || !msg) {
                showAlert('الرجاء ملء جميع الحقول المطلوبة!', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showAlert('الرجاء إدخال بريد إلكتروني صحيح!', 'error');
                return;
            }

            // محاكاة إرسال ناجح
            showAlert('جاري إرسال رسالتك...', 'success');
            setTimeout(() => {
                showAlert('تم إرسال رسالتك بنجاح لمتجر موسيقاتي! سنقوم بالرد عليك خلال 24 ساعة عبر بريدك الإلكتروني.', 'success');
                form.reset();
            }, 1500);
        });
    }

    function showAlert(message, type) {
        if (!alertBox) return;
        alertBox.textContent = message;
        alertBox.className = 'form-alert ' + type;
        alertBox.style.display = 'block';

        // إخفاء التنبيهات بعد 6 ثوانٍ في حال النجاح
        if (type === 'success' && message.includes('بنجاح')) {
            setTimeout(() => {
                alertBox.style.display = 'none';
            }, 6000);
        }
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}
