
// =====================================================
// ZIYO MOBILE — ADMIN PANEL PRO
// Telefonlar | Soatlar | Quloqchinlar
// Savatcha | Buyurtmalar | Admin Dashboard PRO
// CRUD | localStorage | Qidiruv | Filtrlash
// Savdo grafigi | TOP mahsulotlar | Statistika
// =====================================================


// =====================================================
// 1. BOSHLANG'ICH MAHSULOTLAR
// =====================================================

const defaultProducts = [
    {
        id: 1,
        category: "Telefonlar",
        name: "iPhone 16 Pro Max",
        brand: "Apple",
        price: 18500000,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
        memory: "256 GB",
        color: "Titanium",
        description: "Apple kompaniyasining kuchli va zamonaviy premium smartfoni."
    },
    {
        id: 2,
        category: "Telefonlar",
        name: "Samsung Galaxy S25 Ultra",
        brand: "Samsung",
        price: 16500000,
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
        memory: "256 GB",
        color: "Titanium Black",
        description: "Samsung kompaniyasining flagman smartfoni."
    },
    {
        id: 3,
        category: "Telefonlar",
        name: "Xiaomi 15 Pro",
        brand: "Xiaomi",
        price: 9500000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
        memory: "256 GB",
        color: "Black",
        description: "Yuqori tezlik va zamonaviy kamera imkoniyatlariga ega smartfon."
    },
    {
        id: 4,
        category: "Telefonlar",
        name: "Redmi Note 14 Pro",
        brand: "Redmi",
        price: 4200000,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500",
        memory: "256 GB",
        color: "Midnight Black",
        description: "Qulay narx va yaxshi imkoniyatlarni birlashtirgan smartfon."
    },
    {
        id: 5,
        category: "Soatlar",
        name: "Apple Watch Series 10",
        brand: "Apple",
        price: 5200000,
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500",
        memory: "GPS",
        color: "Black",
        description: "Zamonaviy dizayn va sog‘liqni kuzatish imkoniyatlariga ega aqlli soat."
    },
    {
        id: 6,
        category: "Soatlar",
        name: "Samsung Galaxy Watch 7",
        brand: "Samsung",
        price: 3900000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        memory: "44 mm",
        color: "Silver",
        description: "Kundalik foydalanish va sport uchun zamonaviy aqlli soat."
    },
    {
        id: 7,
        category: "Quloqchinlar",
        name: "Apple AirPods Pro 2",
        brand: "Apple",
        price: 2900000,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
        memory: "USB-C",
        color: "White",
        description: "Shovqinni kamaytirish va sifatli ovozga ega simsiz quloqchin."
    },
    {
        id: 8,
        category: "Quloqchinlar",
        name: "Samsung Galaxy Buds3 Pro",
        brand: "Samsung",
        price: 2200000,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500",
        memory: "Bluetooth",
        color: "Silver",
        description: "Yuqori sifatli ovoz va qulay dizaynga ega simsiz quloqchin."
    },
    {
        id: 9,
        category: "Quloqchinlar",
        name: "Redmi Buds 5 Pro",
        brand: "Redmi",
        price: 750000,
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
        memory: "Bluetooth",
        color: "Black",
        description: "Qulay narxdagi simsiz quloqchin."
    }
];


// =====================================================
// 2. LOCALSTORAGE VA ASOSIY MA'LUMOTLAR
// =====================================================

function loadData(key, fallback) {
    try {
        const data = localStorage.getItem(key);

        return data === null
            ? fallback
            : JSON.parse(data);

    } catch (error) {
        console.error(key + " ma'lumotini o'qishda xato:", error);
        return fallback;
    }
}


function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;

    } catch (error) {
        console.error(key + " ma'lumotini saqlashda xato:", error);

        if (
            error.name === "QuotaExceededError" ||
            error.name === "NS_ERROR_DOM_QUOTA_REACHED"
        ) {
            alert(
                "Brauzer xotirasi to‘lib qolgan!\n\n" +
                "Rasm hajmini kichraytiring yoki brauzer xotirasidagi " +
                "keraksiz ma'lumotlarni tozalang."
            );
        } else {
            alert("Ma'lumotni saqlashda xatolik yuz berdi!");
        }

        return false;
    }
}


let products = loadData("ziyoMobileProducts", defaultProducts);

if (!Array.isArray(products)) {
    products = [...defaultProducts];
}

products = products.map(product => ({
    ...product,
    category: product.category || "Telefonlar"
}));


// Eski foydalanuvchilarga soat va quloqchinlarni qo‘shish.

if (!localStorage.getItem("ziyoMobileAccessoriesAdded")) {
    const accessoryProducts = defaultProducts.filter(
        product => product.id >= 5
    );

    accessoryProducts.forEach(accessory => {
        const exists = products.some(
            product => Number(product.id) === accessory.id
        );

        if (!exists) {
            products.push(accessory);
        }
    });

    if (saveData("ziyoMobileProducts", products)) {
        saveData("ziyoMobileAccessoriesAdded", true);
    }
}


let cart = loadData("ziyoMobileCart", []);

if (!Array.isArray(cart)) {
    cart = [];
}

cart = cart.map(item => ({
    ...item,
    quantity: Math.max(1, Number(item.quantity) || 1),
    price: Number(item.price) || 0
}));


let orders = loadData("ziyoMobileOrders", []);

if (!Array.isArray(orders)) {
    orders = [];
}


let activeBrand = "All";
let activeCategory = "All";

let activeProduct = null;
let editingProductId = null;

let adminLoggedIn = false;

let selectedProductImage = "";

const ADMIN_LOGIN = "sanjarbek";
const ADMIN_PASSWORD = "202";


function saveProducts() {
    return saveData("ziyoMobileProducts", products);
}


function saveCart() {
    return saveData("ziyoMobileCart", cart);
}


function saveOrders() {
    return saveData("ziyoMobileOrders", orders);
}


function formatPrice(price) {
    return Number(price || 0).toLocaleString("uz-UZ");
}


function getNextProductId() {
    return products.length
        ? Math.max(...products.map(p => Number(p.id) || 0)) + 1
        : 1;
}


function getCartTotal() {
    return cart.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0
    );
}


// =====================================================
// 3. HTML XAVFSIZ CHIQARISH
// =====================================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// =====================================================
// 4. MAHSULOTLARNI SAYTDA KO'RSATISH
// =====================================================

function renderProducts(list = products) {
    const grid = document.getElementById("productGrid");

    if (!grid) return;

    if (list.length === 0) {
        grid.innerHTML = `
            <div class="no-products">
                <i class="fas fa-search"></i>
                <h3>Mahsulot topilmadi</h3>
                <p>Boshqa mahsulot nomini qidirib ko‘ring.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = list.map(product => `
        <div class="product-card">
            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                loading="lazy"
                onerror="this.src='https://placehold.co/400x300/14243a/ffffff?text=ZIYO+MOBILE'">

            <p class="brand-name">
                ${escapeHTML(product.category || "Telefonlar")}
                ·
                ${escapeHTML(product.brand)}
            </p>

            <h3>${escapeHTML(product.name)}</h3>

            <p class="price">
                ${formatPrice(product.price)} so‘m
            </p>

            <div class="product-buttons">
                <button onclick="addToCart(${Number(product.id)})">
                    <i class="fas fa-cart-plus"></i>
                    Savatchaga qo‘shish
                </button>

                <button
                    class="details-btn"
                    onclick="showProductDetails(${Number(product.id)})">
                    <i class="fas fa-eye"></i>
                    Batafsil ma'lumot
                </button>
            </div>
        </div>
    `).join("");
}


// =====================================================
// 5. KATEGORIYA VA BREND FILTRLASH
// =====================================================

function filterCategory(category, button) {
    activeCategory = category;

    document.querySelectorAll(".category-list button")
        .forEach(btn => btn.classList.remove("active"));

    if (button) {
        button.classList.add("active");
    }

    const title = document.getElementById("catalogTitle");

    if (title) {
        title.textContent = category === "All"
            ? "Barcha mahsulotlar"
            : category;
    }

    applyFilters();
}


function filterBrand(brand, button) {
    activeBrand = brand;

    document.querySelectorAll("#brands .brand-list button")
        .forEach(btn => btn.classList.remove("active"));

    if (button) {
        button.classList.add("active");
    }

    applyFilters();
}


// =====================================================
// 6. QIDIRUV VA SARALASH
// =====================================================

function applyFilters() {
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");

    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const sort = sortSelect
        ? sortSelect.value
        : "default";

    let filtered = products.filter(product => {
        const productCategory = product.category || "Telefonlar";

        const categoryMatch =
            activeCategory === "All" ||
            productCategory === activeCategory;

        const brandMatch =
            activeBrand === "All" ||
            product.brand === activeBrand;

        const searchableText = [
            product.name,
            product.brand,
            product.category,
            product.description,
            product.memory,
            product.color
        ].join(" ").toLowerCase();

        return categoryMatch &&
            brandMatch &&
            searchableText.includes(search);
    });

    if (sort === "low") {
        filtered.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "high") {
        filtered.sort((a, b) => Number(b.price) - Number(a.price));
    }

    if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts(filtered);
}


// =====================================================
// 7. SAVATCHAGA MAHSULOT QO'SHISH
// =====================================================

function addToCart(id) {
    const product = products.find(
        p => Number(p.id) === Number(id)
    );

    if (!product) {
        alert("Mahsulot topilmadi!");
        return;
    }

    const existing = cart.find(
        item => Number(item.id) === Number(product.id)
    );

    const previousCart = JSON.stringify(cart);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            category: product.category || "Telefonlar",
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });
    }

    if (!saveCart()) {
        cart = JSON.parse(previousCart);
        return;
    }

    updateCart();
}


// =====================================================
// 8. MAHSULOT SONINI O'ZGARTIRISH
// =====================================================

function changeQuantity(id, amount) {
    const previousCart = JSON.stringify(cart);

    const item = cart.find(
        p => Number(p.id) === Number(id)
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(
            p => Number(p.id) !== Number(id)
        );
    }

    if (!saveCart()) {
        cart = JSON.parse(previousCart);
        return;
    }

    updateCart();
}


// =====================================================
// 9. SAVATCHADAN O'CHIRISH
// =====================================================

function removeFromCart(id) {
    const previousCart = JSON.stringify(cart);

    cart = cart.filter(
        item => Number(item.id) !== Number(id)
    );

    if (!saveCart()) {
        cart = JSON.parse(previousCart);
        return;
    }

    updateCart();
}


// =====================================================
// 10. SAVATCHANI YANGILASH
// =====================================================

function updateCart() {
    const countElement = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    const count = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    );

    if (countElement) {
        countElement.textContent = count;
    }

    if (cartItems) {
        if (!cart.length) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <i class="fas fa-bag-shopping"></i>
                    </div>

                    <h3>Savatchangiz hozircha bo‘sh</h3>
                    <p>O‘zingizga yoqqan mahsulotni tanlang.</p>

                    <button
                        class="continue-shopping-btn"
                        onclick="closeModals(); document.getElementById('products').scrollIntoView({behavior:'smooth'});">
                        Xaridni davom ettirish
                    </button>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <article class="cart-item">
                    <div class="cart-item-image-wrap">
                        <img
                            class="cart-item-image"
                            src="${escapeHTML(item.image)}"
                            alt="${escapeHTML(item.name)}"
                            onerror="this.src='https://placehold.co/160x160/14243a/ffffff?text=ZIYO'">
                    </div>

                    <div class="cart-item-info">
                        <h3>${escapeHTML(item.name)}</h3>

                        <p class="cart-item-unit-price">
                            ${formatPrice(item.price)} so‘m
                        </p>

                        <div class="cart-item-bottom">
                            <div class="quantity-controls">
                                <button
                                    aria-label="Kamaytirish"
                                    onclick="changeQuantity(${Number(item.id)}, -1)">
                                    <i class="fas fa-minus"></i>
                                </button>

                                <span>${Number(item.quantity)}</span>

                                <button
                                    aria-label="Ko‘paytirish"
                                    onclick="changeQuantity(${Number(item.id)}, 1)">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>

                            <strong class="cart-item-subtotal">
                                ${formatPrice(item.price * item.quantity)} so‘m
                            </strong>
                        </div>
                    </div>

                    <button
                        class="remove-btn"
                        aria-label="Savatchadan o‘chirish"
                        title="O‘chirish"
                        onclick="removeFromCart(${Number(item.id)})">
                        <i class="fas fa-trash-can"></i>
                    </button>
                </article>
            `).join("");
        }
    }

    if (cartTotal) {
        cartTotal.textContent = formatPrice(getCartTotal());
    }

    const checkoutButton = document.querySelector(
        ".cart-total .main-btn"
    );

    if (checkoutButton) {
        checkoutButton.disabled = cart.length === 0;
    }

    const subtitle = document.getElementById("cartSubtitle");

    if (subtitle) {
        subtitle.textContent = count + " ta mahsulot tanlangan";
    }

    updateCheckoutSummary();
}


// =====================================================
// 11. MAHSULOT BATAFSIL MA'LUMOTI
// =====================================================

function showProductDetails(id) {
    const product = products.find(
        p => Number(p.id) === Number(id)
    );

    if (!product) return;

    activeProduct = product;

    const details = document.getElementById("productDetails");
    const overlay = document.getElementById("overlay");
    const modal = document.getElementById("detailsModal");

    if (!details || !overlay || !modal) return;

    details.innerHTML = `
        <div class="details-content">
            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                onerror="this.src='https://placehold.co/400x300/14243a/ffffff?text=ZIYO+MOBILE'">

            <div class="details-info">
                <p>
                    ${escapeHTML(product.category || "Telefonlar")}
                    ·
                    ${escapeHTML(product.brand)}
                </p>

                <h2>${escapeHTML(product.name)}</h2>

                <div class="detail-price">
                    ${formatPrice(product.price)} so‘m
                </div>

                <p>
                    <strong>Model / Xotira:</strong>
                    ${escapeHTML(product.memory || "-")}
                </p>

                <p>
                    <strong>Rang:</strong>
                    ${escapeHTML(product.color || "-")}
                </p>

                <p>${escapeHTML(product.description || "")}</p>

                <button
                    class="main-btn"
                    onclick="addToCart(${Number(product.id)})">
                    <i class="fas fa-cart-plus"></i>
                    Savatchaga qo‘shish
                </button>
            </div>
        </div>
    `;

    overlay.style.display = "block";
    modal.style.display = "block";

    requestAnimationFrame(() => {
        overlay.classList.add("active");
    });
}


// =====================================================
// 12. SAVATCHA VA UMUMIY MODAL OYNALAR
// =====================================================

function openCart() {
    const overlay = document.getElementById("overlay");
    const cartPanel = document.getElementById("cartModal");

    if (!overlay || !cartPanel) return;

    updateCart();

    overlay.style.display = "block";
    cartPanel.style.display = "flex";

    document.body.classList.add("drawer-open");

    requestAnimationFrame(() => {
        overlay.classList.add("active");
        cartPanel.classList.add("active");
    });
}


function showLogin() {
    const overlay = document.getElementById("overlay");
    const loginModal = document.getElementById("loginModal");

    if (!overlay || !loginModal) return;

    overlay.style.display = "block";

    requestAnimationFrame(() => {
        overlay.classList.add("active");
    });

    loginModal.style.display = "block";

    const error = document.getElementById("loginError");
    const form = document.getElementById("loginForm");

    if (error) error.textContent = "";
    if (form) form.reset();
}


function closeModals() {
    const overlay = document.getElementById("overlay");
    const cartPanel = document.getElementById("cartModal");

    if (overlay) overlay.classList.remove("active");
    if (cartPanel) cartPanel.classList.remove("active");

    document.body.classList.remove("drawer-open");

    const loginModal = document.getElementById("loginModal");
    const detailsModal = document.getElementById("detailsModal");

    if (loginModal) loginModal.style.display = "none";
    if (detailsModal) detailsModal.style.display = "none";

    closeOrderModal();

    window.setTimeout(() => {
        if (cartPanel && !cartPanel.classList.contains("active")) {
            cartPanel.style.display = "none";
        }

        const orderOverlay = document.getElementById("orderModalOverlay");

        if (
            overlay &&
            !overlay.classList.contains("active") &&
            (!orderOverlay || orderOverlay.style.display === "none")
        ) {
            overlay.style.display = "none";
        }
    }, 320);
}


// =====================================================
// 13. BUYURTMA OYNASI — SAVATCHADAN OCHISH
// =====================================================

function checkout() {
    if (cart.length === 0) {
        alert("Savatcha bo‘sh!");
        return;
    }

    openOrderModal();
}


function openOrderModal() {
    if (cart.length === 0) {
        alert("Savatcha bo‘sh!");
        return;
    }

    const orderOverlay = document.getElementById("orderModalOverlay");
    const orderModal = document.getElementById("orderModal");

    if (!orderOverlay || !orderModal) {
        alert("Buyurtma oynasi HTML kodida topilmadi!");
        return;
    }

    const mainOverlay = document.getElementById("overlay");
    const cartPanel = document.getElementById("cartModal");

    if (cartPanel) {
        cartPanel.classList.remove("active");
        cartPanel.style.display = "none";
    }

    if (mainOverlay) {
        mainOverlay.classList.remove("active");
        mainOverlay.style.display = "none";
    }

    document.body.classList.remove("drawer-open");

    const form = document.getElementById("orderForm");

    if (form) form.reset();

    updateCheckoutSummary();

    orderOverlay.style.display = "block";
    orderModal.style.display = "block";

    requestAnimationFrame(() => {
        orderOverlay.classList.add("active");
        orderModal.classList.add("active");
    });
}


// =====================================================
// 14. BUYURTMA OYNASINI YOPISH
// =====================================================

function closeOrderModal() {
    const orderOverlay = document.getElementById("orderModalOverlay");
    const orderModal = document.getElementById("orderModal");

    if (!orderOverlay || !orderModal) return;

    orderOverlay.classList.remove("active");
    orderModal.classList.remove("active");

    window.setTimeout(() => {
        orderOverlay.style.display = "none";
        orderModal.style.display = "none";
    }, 300);
}


// =====================================================
// 15. BUYURTMA OYNASIDA SAVATCHA MA'LUMOTLARI
// =====================================================

function updateCheckoutSummary() {
    const summary = document.getElementById("checkoutOrderSummary");

    if (!summary) return;

    if (cart.length === 0) {
        summary.innerHTML = `<p>Savatchada mahsulot mavjud emas.</p>`;
        return;
    }

    summary.innerHTML = `
        <div class="order-summary">
            <h3>
                <i class="fas fa-shopping-bag"></i>
                Buyurtma tarkibi
            </h3>

            ${cart.map(item => `
                <div class="order-summary-row">
                    <span>
                        ${escapeHTML(item.name)} × ${Number(item.quantity)}
                    </span>

                    <strong>
                        ${formatPrice(item.price * item.quantity)} so‘m
                    </strong>
                </div>
            `).join("")}

            <div class="order-summary-row order-summary-total">
                <span>Jami to‘lov:</span>
                <strong>${formatPrice(getCartTotal())} so‘m</strong>
            </div>
        </div>
    `;
}


// =====================================================
// 16. BUYURTMANI RASMIYLASHTIRISH VA SAQLASH
// =====================================================

function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Savatcha bo‘sh!");
        closeOrderModal();
        return;
    }

    const nameInput = document.getElementById("customerName");
    const phoneInput = document.getElementById("customerPhone");
    const addressInput = document.getElementById("customerAddress");
    const noteInput = document.getElementById("orderNote");

    if (!nameInput || !phoneInput) {
        alert("Buyurtma formasi maydonlari topilmadi!");
        return;
    }

    const customerName = nameInput.value.trim();
    const customerPhone = phoneInput.value.trim();

    const customerAddress = addressInput
        ? addressInput.value.trim()
        : "";

    const orderNote = noteInput
        ? noteInput.value.trim()
        : "";

    if (!customerName) {
        alert("Ism va familiyangizni kiriting!");
        nameInput.focus();
        return;
    }

    if (!customerPhone) {
        alert("Telefon raqamingizni kiriting!");
        phoneInput.focus();
        return;
    }

    const phoneDigits = customerPhone.replace(/\D/g, "");

    if (phoneDigits.length < 9 || phoneDigits.length > 15) {
        alert("Telefon raqamingizni to‘g‘ri kiriting!");
        phoneInput.focus();
        return;
    }

    const newOrder = {
        id: Date.now(),
        customer: customerName,
        phone: customerPhone,
        address: customerAddress,
        note: orderNote,

        items: cart.map(item => ({ ...item })),

        total: getCartTotal(),

        date: new Date().toLocaleString("uz-UZ"),

        // Yangi maydon: Dashboard sanalarni aniq hisoblaydi.
        createdAt: new Date().toISOString(),

        status: "Kutilmoqda"
    };

    orders.unshift(newOrder);

    if (!saveOrders()) {
        orders.shift();
        return;
    }

    const previousCart = cart;
    cart = [];

    if (!saveCart()) {
        cart = previousCart;
        orders.shift();
        saveOrders();
        return;
    }

    updateCart();
    closeOrderModal();

    alert(
        "Buyurtmangiz muvaffaqiyatli qabul qilindi!\n\n" +
        "Buyurtma raqami: " + newOrder.id
    );

    if (adminLoggedIn) {
        updateDashboard();
        renderAdminOrders();
    }
}


// =====================================================
// 17. ADMIN LOGIN
// =====================================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = document
            .getElementById("adminUsername")
            .value.trim();

        const password = document
            .getElementById("adminPassword")
            .value;

        if (
            username === ADMIN_LOGIN &&
            password === ADMIN_PASSWORD
        ) {
            adminLoggedIn = true;

            closeModals();
            openAdminPanel();

            alert("Admin panelga xush kelibsiz!");

        } else {
            const error = document.getElementById("loginError");

            if (error) {
                error.textContent = "Login yoki parol noto‘g‘ri!";
            }
        }
    });
}


// =====================================================
// 18. ADMIN PANELNI OCHISH
// =====================================================

function openAdminPanel() {
    if (!adminLoggedIn) return;

    const panel = document.getElementById("adminPanel");

    if (!panel) return;

    panel.style.position = "fixed";
    panel.style.inset = "0";
    panel.style.zIndex = "300";
    panel.style.overflowY = "auto";
    panel.style.display = "block";

    updateDashboard();
    renderAdminProducts();
    renderAdminOrders();

    showAdminPage(
        "dashboard",
        document.querySelector(".admin-nav")
    );
}


// =====================================================
// 19. ADMIN PANELDAN CHIQISH
// =====================================================

function adminLogout() {
    adminLoggedIn = false;

    const panel = document.getElementById("adminPanel");

    if (panel) {
        panel.style.display = "none";
    }

    alert("Admin paneldan chiqdingiz!");
}


// =====================================================
// 20. ADMIN SAHIFALARINI ALMASHTIRISH
// =====================================================

function showAdminPage(page, button) {
    if (!adminLoggedIn) return;

    document.querySelectorAll(".admin-page").forEach(item => {
        item.classList.remove("active");
    });

    document.querySelectorAll(".admin-nav").forEach(item => {
        item.classList.remove("active");
    });

    const target = document.getElementById(page + "Page");

    if (target) {
        target.classList.add("active");
    }

    if (button) {
        button.classList.add("active");
    }

    const titles = {
        dashboard: "Dashboard",
        products: "Mahsulotlar",
        orders: "Buyurtmalar"
    };

    const pageTitle = document.getElementById("adminPageTitle");

    if (pageTitle) {
        pageTitle.textContent = titles[page] || "Admin Panel";
    }

    if (page === "dashboard") {
        updateDashboard();
    }

    if (page === "products") {
        renderAdminProducts();
    }

    if (page === "orders") {
        renderAdminOrders();
    }
}


// =====================================================
// 21. DASHBOARD UCHUN SANA YORDAMCHI FUNKSIYALARI
// =====================================================

// Yangi buyurtmalarda createdAt ishlatiladi.
// Eski buyurtmalarda date maydonidan sana olinadi.

function getOrderDate(order) {
    if (!order) return null;

    if (order.createdAt) {
        const createdDate = new Date(order.createdAt);

        if (!isNaN(createdDate.getTime())) {
            return createdDate;
        }
    }

    if (order.date) {
        const match = String(order.date).match(
            /(\d{1,2})\.(\d{1,2})\.(\d{4})(?:,\s*(\d{1,2}):(\d{2})(?::(\d{2}))?)?/
        );

        if (match) {
            const day = Number(match[1]);
            const month = Number(match[2]) - 1;
            const year = Number(match[3]);

            const hours = Number(match[4] || 0);
            const minutes = Number(match[5] || 0);
            const seconds = Number(match[6] || 0);

            const parsedDate = new Date(
                year,
                month,
                day,
                hours,
                minutes,
                seconds
            );

            if (!isNaN(parsedDate.getTime())) {
                return parsedDate;
            }
        }

        const fallbackDate = new Date(order.date);

        if (!isNaN(fallbackDate.getTime())) {
            return fallbackDate;
        }
    }

    return null;
}


function isSameDay(date1, date2) {
    if (!date1 || !date2) return false;

    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
}


function isSameMonth(date1, date2) {
    if (!date1 || !date2) return false;

    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth()
    );
}


function getDeliveredOrders() {
    return orders.filter(
        order => order.status === "Yetkazildi"
    );
}


function getOrderRevenue(orderList) {
    return orderList.reduce(
        (sum, order) => sum + Math.max(0, Number(order.total) || 0),
        0
    );
}


// =====================================================
// BUYURTMALAR HOLATI — DOIRA DIAGRAMMASI
// =====================================================

function renderOrderStatusChart() {

    const pendingOrders = orders.filter(
        order => order.status === "Kutilmoqda"
    );

    const progressOrders = orders.filter(
        order => order.status === "Jarayonda"
    );

    const deliveredOrders = orders.filter(
        order => order.status === "Yetkazildi"
    );

    const cancelledOrders = orders.filter(
        order => order.status === "Bekor qilindi"
    );

    const total = orders.length;

    // Har bir holat foizini hisoblash.

    function calculatePercentage(count) {
        return total > 0
            ? (count / total) * 100
            : 0;
    }

    const pendingPercentage = calculatePercentage(
        pendingOrders.length
    );

    const progressPercentage = calculatePercentage(
        progressOrders.length
    );

    const deliveredPercentage = calculatePercentage(
        deliveredOrders.length
    );

    const cancelledPercentage = calculatePercentage(
        cancelledOrders.length
    );

    // HTML elementlarini olish.

    const donut = document.getElementById("orderDonutChart");

    const donutTotal = document.getElementById("donutTotalCount");

    const pendingPercent = document.getElementById("pendingPercentage");

    const progressPercent = document.getElementById("progressPercentage");

    const deliveredPercent = document.getElementById("deliveredPercentage");

    const cancelledPercent = document.getElementById("cancelledPercentage");

    // Markazdagi jami buyurtmalar soni.

    if (donutTotal) {
        donutTotal.textContent = total;
    }

    // Foizlarni chiqarish.

    if (pendingPercent) {
        pendingPercent.textContent =
            Math.round(pendingPercentage) + "%";
    }

    if (progressPercent) {
        progressPercent.textContent =
            Math.round(progressPercentage) + "%";
    }

    if (deliveredPercent) {
        deliveredPercent.textContent =
            Math.round(deliveredPercentage) + "%";
    }

    if (cancelledPercent) {
        cancelledPercent.textContent =
            Math.round(cancelledPercentage) + "%";
    }

    // Doira diagrammasining ranglarini yangilash.

    if (donut) {

        if (total === 0) {

            donut.style.background =
                "conic-gradient(#26384e 0% 100%)";

        } else {

            const pendingEnd = pendingPercentage;

            const progressEnd =
                pendingEnd + progressPercentage;

            const deliveredEnd =
                progressEnd + deliveredPercentage;

            const cancelledEnd =
                deliveredEnd + cancelledPercentage;

            donut.style.background = `
                conic-gradient(
                    from -90deg,

                    #ffbd4a 0% ${pendingEnd}%,

                    #25a5ff ${pendingEnd}% ${progressEnd}%,

                    #35d6a5 ${progressEnd}% ${deliveredEnd}%,

                    #ff6b81 ${deliveredEnd}% ${cancelledEnd}%
                )
            `;
        }
    }
}


// =====================================================
// 22. DASHBOARD STATISTIKASI — PRO
// =====================================================

function updateDashboard() {
    const statProducts = document.getElementById("statProducts");
    const statOrders = document.getElementById("statOrders");
    const statPending = document.getElementById("statPending");
    const statRevenue = document.getElementById("statRevenue");

    const statDelivered = document.getElementById("statDelivered");
    const statRevenueToday = document.getElementById("statRevenueToday");
    const statRevenueMonth = document.getElementById("statRevenueMonth");
    const statAverageOrder = document.getElementById("statAverageOrder");

    const dashboardCurrentDate = document.getElementById(
        "dashboardCurrentDate"
    );

    const now = new Date();

    // Umumiy mahsulot va buyurtmalar.

    if (statProducts) {
        statProducts.textContent = products.length;
    }

    if (statOrders) {
        statOrders.textContent = orders.length;
    }
    // Doira diagrammasini yangilash.
    renderOrderStatusChart();

    // Buyurtmalar holati.

    const pendingOrders = orders.filter(
        order => order.status === "Kutilmoqda"
    );

    const progressOrders = orders.filter(
        order => order.status === "Jarayonda"
    );

    const deliveredOrders = getDeliveredOrders();

    const cancelledOrders = orders.filter(
        order => order.status === "Bekor qilindi"
    );

    if (statPending) {
        statPending.textContent = pendingOrders.length;
    }

    const statusPendingCount = document.getElementById(
        "statusPendingCount"
    );

    const statusProgressCount = document.getElementById(
        "statusProgressCount"
    );

    const statusDeliveredCount = document.getElementById(
        "statusDeliveredCount"
    );

    const statusCancelledCount = document.getElementById(
        "statusCancelledCount"
    );

    const statusTotalCount = document.getElementById(
        "statusTotalCount"
    );

    if (statusPendingCount) {
        statusPendingCount.textContent = pendingOrders.length;
    }

    if (statusProgressCount) {
        statusProgressCount.textContent = progressOrders.length;
    }

    if (statusDeliveredCount) {
        statusDeliveredCount.textContent = deliveredOrders.length;
    }

    if (statusCancelledCount) {
        statusCancelledCount.textContent = cancelledOrders.length;
    }

    if (statusTotalCount) {
        statusTotalCount.textContent = orders.length;
    }

    // Umumiy tushum.
    // Faqat yetkazilgan buyurtmalar hisoblanadi.

    const totalRevenue = getOrderRevenue(deliveredOrders);

    if (statRevenue) {
        statRevenue.textContent = formatPrice(totalRevenue);
    }

    // Bugungi tushum.

    const todayOrders = deliveredOrders.filter(order => {
        const orderDate = getOrderDate(order);
        return isSameDay(orderDate, now);
    });

    const todayRevenue = getOrderRevenue(todayOrders);

    if (statRevenueToday) {
        statRevenueToday.textContent = formatPrice(todayRevenue);
    }

    // Joriy oydagi tushum.

    const monthOrders = deliveredOrders.filter(order => {
        const orderDate = getOrderDate(order);
        return isSameMonth(orderDate, now);
    });

    const monthRevenue = getOrderRevenue(monthOrders);

    if (statRevenueMonth) {
        statRevenueMonth.textContent = formatPrice(monthRevenue);
    }

    // Yetkazilgan buyurtmalar soni.

    if (statDelivered) {
        statDelivered.textContent = deliveredOrders.length;
    }

    // O'rtacha buyurtma qiymati.

    const averageOrder = deliveredOrders.length
        ? totalRevenue / deliveredOrders.length
        : 0;

    if (statAverageOrder) {
        statAverageOrder.textContent = formatPrice(
            Math.round(averageOrder)
        );
    }

    // Dashboard sanasi.

    if (dashboardCurrentDate) {
        dashboardCurrentDate.textContent = now.toLocaleDateString(
            "uz-UZ",
            {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        );
    }

    renderRecentOrders();
    renderSalesChart();
    renderTopSellingProducts();
}


// =====================================================
// 23. SAVDO GRAFIGI — CANVAS PRO
// =====================================================

function renderSalesChart() {
    const canvas = document.getElementById("salesChart");

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    const periodSelect = document.getElementById("salesPeriod");

    const period = periodSelect
        ? periodSelect.value
        : "7";

    const now = new Date();

    const chartData = [];

    // 7 KUNLIK GRAFIK.

    if (period === "7") {
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now);

            date.setHours(0, 0, 0, 0);
            date.setDate(date.getDate() - i);

            const revenue = getOrderRevenue(
                getDeliveredOrders().filter(order => {
                    return isSameDay(getOrderDate(order), date);
                })
            );

            chartData.push({
                label: date.toLocaleDateString("uz-UZ", {
                    day: "2-digit",
                    month: "2-digit"
                }),
                value: revenue
            });
        }
    }

    // 30 KUNLIK GRAFIK.

    else if (period === "30") {
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now);

            date.setHours(0, 0, 0, 0);
            date.setDate(date.getDate() - i);

            const revenue = getOrderRevenue(
                getDeliveredOrders().filter(order => {
                    return isSameDay(getOrderDate(order), date);
                })
            );

            chartData.push({
                label: date.getDate() + "",
                value: revenue
            });
        }
    }

    // 12 OYLIK GRAFIK.

    else if (period === "12") {
        for (let i = 11; i >= 0; i--) {
            const date = new Date(
                now.getFullYear(),
                now.getMonth() - i,
                1
            );

            const revenue = getOrderRevenue(
                getDeliveredOrders().filter(order => {
                    return isSameMonth(getOrderDate(order), date);
                })
            );

            chartData.push({
                label: date.toLocaleDateString("uz-UZ", {
                    month: "short"
                }),
                value: revenue
            });
        }
    }

    // CANVAS O'LCHAMLARI.

    const rect = canvas.getBoundingClientRect();

    const width = Math.max(rect.width, 300);
    const height = Math.max(rect.height, 220);

    const pixelRatio = Math.max(
        1,
        Math.min(window.devicePixelRatio || 1, 2)
    );

    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);

    context.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

    context.clearRect(0, 0, width, height);

    // GRAFIK MAYDONI.

    const padding = {
        top: 25,
        right: 20,
        bottom: 40,
        left: 65
    };

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const maxValue = Math.max(
        ...chartData.map(item => item.value),
        100000
    );

    const roundedMax = Math.ceil(maxValue / 4 / 100000) * 100000;

    // ORQA FON.

    context.fillStyle = "transparent";
    context.fillRect(0, 0, width, height);

    // Y O'QI VA GORIZONTAL CHIZIQLAR.

    context.font = "11px Arial";
    context.textAlign = "right";
    context.textBaseline = "middle";

    for (let i = 0; i <= 4; i++) {
        const y = padding.top + chartHeight - (chartHeight / 4) * i;

        const value = roundedMax / 4 * i;

        context.beginPath();
        context.strokeStyle = "rgba(150, 170, 195, 0.15)";
        context.lineWidth = 1;

        context.moveTo(padding.left, y);
        context.lineTo(width - padding.right, y);

        context.stroke();

        let label;

        if (value >= 1000000) {
            label = (value / 1000000).toFixed(
                value % 1000000 === 0 ? 0 : 1
            ) + " mln";
        } else {
            label = Math.round(value / 1000) + " ming";
        }

        context.fillStyle = "#94a3b8";
        context.fillText(label, padding.left - 8, y);
    }

    // MA'LUMOTLAR NUQTALARI.

    const stepX = chartData.length > 1
        ? chartWidth / (chartData.length - 1)
        : chartWidth;

    const points = chartData.map((item, index) => {
        const x = padding.left + stepX * index;

        const y = padding.top +
            chartHeight -
            (item.value / roundedMax) * chartHeight;

        return {
            x,
            y,
            value: item.value,
            label: item.label
        };
    });

    // CHIZIQ OSTIDAGI MAYDON.

    if (points.length > 1) {
        const gradient = context.createLinearGradient(
            0,
            padding.top,
            0,
            height - padding.bottom
        );

        gradient.addColorStop(0, "rgba(37, 165, 255, 0.30)");
        gradient.addColorStop(1, "rgba(37, 165, 255, 0.01)");

        context.beginPath();
        context.moveTo(points[0].x, points[0].y);

        points.forEach(point => {
            context.lineTo(point.x, point.y);
        });

        context.lineTo(
            points[points.length - 1].x,
            height - padding.bottom
        );

        context.lineTo(
            points[0].x,
            height - padding.bottom
        );

        context.closePath();

        context.fillStyle = gradient;
        context.fill();
    }

    // ASOSIY GRAFIK CHIZIG'I.

    if (points.length > 1) {
        context.beginPath();

        context.moveTo(points[0].x, points[0].y);

        points.forEach(point => {
            context.lineTo(point.x, point.y);
        });

        context.strokeStyle = "#25a5ff";
        context.lineWidth = 3;
        context.lineJoin = "round";
        context.lineCap = "round";

        context.stroke();
    }

    // NUQTALAR.

    points.forEach(point => {
        context.beginPath();

        context.arc(
            point.x,
            point.y,
            chartData.length > 12 ? 2.5 : 4,
            0,
            Math.PI * 2
        );

        context.fillStyle = "#25a5ff";
        context.fill();

        context.strokeStyle = "#ffffff";
        context.lineWidth = 1.5;
        context.stroke();
    });

    // X O'QI SANALARI.

    context.fillStyle = "#94a3b8";
    context.font = "10px Arial";
    context.textAlign = "center";
    context.textBaseline = "top";

    const labelStep = chartData.length > 12
        ? Math.ceil(chartData.length / 7)
        : 1;

    points.forEach((point, index) => {
        if (
            index % labelStep === 0 ||
            index === points.length - 1
        ) {
            context.fillText(
                point.label,
                point.x,
                height - padding.bottom + 12
            );
        }
    });

    // MA'LUMOT BO'LMAGANDA.

    const hasSales = chartData.some(item => item.value > 0);

    if (!hasSales) {
        context.fillStyle = "#94a3b8";
        context.font = "13px Arial";
        context.textAlign = "center";
        context.textBaseline = "middle";

        context.fillText(
            "Hozircha savdo ma'lumotlari mavjud emas",
            width / 2,
            height / 2
        );
    }
}


// =====================================================
// 24. TOP-5 ENG KO'P SOTILGAN MAHSULOTLAR
// =====================================================

function renderTopSellingProducts() {
    const container = document.getElementById(
        "topSellingProducts"
    );

    if (!container) return;

    const productSales = {};

    // Faqat yetkazilgan buyurtmalar hisoblanadi.

    getDeliveredOrders().forEach(order => {
        if (!Array.isArray(order.items)) return;

        order.items.forEach(item => {
            const name = item.name || "Noma'lum mahsulot";

            if (!productSales[name]) {
                productSales[name] = {
                    name,
                    quantity: 0,
                    revenue: 0
                };
            }

            const quantity = Math.max(
                0,
                Number(item.quantity) || 0
            );

            const price = Math.max(
                0,
                Number(item.price) || 0
            );

            productSales[name].quantity += quantity;

            productSales[name].revenue += quantity * price;
        });
    });

    const topProducts = Object.values(productSales)
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    if (topProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-admin">
                <i class="fas fa-chart-bar"></i>
                <p>Hozircha sotilgan mahsulotlar mavjud emas.</p>
            </div>
        `;
        return;
    }

    const maxQuantity = Math.max(
        ...topProducts.map(item => item.quantity)
    );

    container.innerHTML = topProducts.map((item, index) => {
        const percentage = maxQuantity > 0
            ? (item.quantity / maxQuantity) * 100
            : 0;

        return `
            <div class="top-product-item">
                <div class="top-product-info">
                    <span class="top-product-rank">
                        ${index + 1}
                    </span>

                    <div class="top-product-details">
                        <strong>${escapeHTML(item.name)}</strong>

                        <span>
                            ${item.quantity} dona sotilgan
                        </span>
                    </div>

                    <strong class="top-product-revenue">
                        ${formatPrice(item.revenue)} so‘m
                    </strong>
                </div>

                <div class="top-product-progress">
                    <div
                        class="top-product-progress-bar"
                        style="width: ${percentage}%">
                    </div>
                </div>
            </div>
        `;
    }).join("");
}


// =====================================================
// 25. SO'NGGI BUYURTMALAR
// =====================================================

function renderRecentOrders() {
    const container = document.getElementById("recentOrders");

    if (!container) return;

    const recent = orders.slice(0, 5);

    if (recent.length === 0) {
        container.innerHTML = `
            <p class="empty-admin">
                Hozircha buyurtmalar mavjud emas.
            </p>
        `;
        return;
    }

    container.innerHTML = recent.map(order => `
        <div class="recent-order">
            <div>
                <strong>${escapeHTML(order.customer || "")}</strong>
                <p>Buyurtma #${escapeHTML(order.id)}</p>
                <p>${escapeHTML(order.date || "")}</p>
            </div>

            <div>
                <strong>${formatPrice(order.total)} so‘m</strong>
                <p>${escapeHTML(order.status || "")}</p>
            </div>
        </div>
    `).join("");
}


// =====================================================
// 26. ADMIN MAHSULOTLAR JADVALI
// =====================================================

function renderAdminProducts() {
    const table = document.getElementById("adminProductsTable");

    if (!table) return;

    if (products.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" class="empty-admin">
                    Mahsulotlar mavjud emas.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = products.map(product => `
        <tr>
            <td>
                <img
                    class="admin-product-img"
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}">
            </td>

            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category || "Telefonlar")}</td>
            <td>${escapeHTML(product.brand)}</td>
            <td>${formatPrice(product.price)} so‘m</td>

            <td>
                <button
                    class="table-btn edit-btn"
                    onclick="editProduct(${Number(product.id)})">
                    <i class="fas fa-edit"></i>
                </button>

                <button
                    class="table-btn delete-btn"
                    onclick="deleteProduct(${Number(product.id)})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");
}


// =====================================================
// 27. RASMLARNI SIQISH VA GALEREYADAN YUKLASH
// =====================================================

function compressProductImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function(event) {
            const image = new Image();

            image.onload = function() {
                const maxSize = 1000;

                let width = image.width;
                let height = image.height;

                if (width > maxSize || height > maxSize) {
                    const ratio = Math.min(
                        maxSize / width,
                        maxSize / height
                    );

                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }

                const canvas = document.createElement("canvas");

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");

                if (!context) {
                    reject(new Error("Canvas yaratilmadi"));
                    return;
                }

                context.fillStyle = "#ffffff";
                context.fillRect(0, 0, width, height);

                context.drawImage(image, 0, 0, width, height);

                const compressedImage = canvas.toDataURL(
                    "image/jpeg",
                    0.75
                );

                resolve(compressedImage);
            };

            image.onerror = function() {
                reject(new Error("Rasmni ochib bo‘lmadi"));
            };

            image.src = event.target.result;
        };

        reader.onerror = function() {
            reject(new Error("Rasmni o‘qib bo‘lmadi"));
        };

        reader.readAsDataURL(file);
    });
}


const productImageInput = document.getElementById("productImage");

if (productImageInput) {
    productImageInput.addEventListener("change", async function() {
        const file = this.files && this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Iltimos, rasm faylini tanlang!");
            this.value = "";
            return;
        }

        if (file.size > 15 * 1024 * 1024) {
            alert("Rasm hajmi 15 MB dan oshmasligi kerak!");
            this.value = "";
            return;
        }

        try {
            selectedProductImage = await compressProductImage(file);

            const preview = document.getElementById(
                "productImagePreview"
            );

            if (preview) {
                preview.src = selectedProductImage;
                preview.style.display = "block";
            }

        } catch (error) {
            console.error("Rasmni tayyorlashda xato:", error);

            alert("Rasmni yuklashda xatolik yuz berdi!");

            this.value = "";
            selectedProductImage = "";
        }
    });
}


// =====================================================
// 28. MAHSULOT QO'SHISH FORMASI
// =====================================================

function openProductForm() {
    if (!adminLoggedIn) return;

    editingProductId = null;
    selectedProductImage = "";

    const form = document.getElementById("productForm");

    if (form) {
        form.reset();
    }

    const editId = document.getElementById("editProductId");
    const category = document.getElementById("productCategory");
    const title = document.getElementById("productFormTitle");

    if (editId) editId.value = "";
    if (category) category.value = "Telefonlar";

    if (title) {
        title.textContent = "Yangi mahsulot qo‘shish";
    }

    const imageInput = document.getElementById("productImage");

    if (imageInput) {
        imageInput.value = "";
    }

    const preview = document.getElementById("productImagePreview");

    if (preview) {
        preview.src = "";
        preview.style.display = "none";
    }

    const overlay = document.getElementById("productFormOverlay");
    const modal = document.getElementById("productFormModal");

    if (overlay) overlay.style.display = "block";
    if (modal) modal.style.display = "block";

    requestAnimationFrame(() => {
        if (overlay) overlay.classList.add("active");
        if (modal) modal.classList.add("active");
    });
}


// =====================================================
// 29. MAHSULOT FORMASINI YOPISH
// =====================================================

function closeProductForm() {
    const overlay = document.getElementById("productFormOverlay");
    const modal = document.getElementById("productFormModal");

    if (overlay) overlay.classList.remove("active");
    if (modal) modal.classList.remove("active");

    window.setTimeout(() => {
        if (overlay) overlay.style.display = "none";
        if (modal) modal.style.display = "none";
    }, 250);

    selectedProductImage = "";
}


// =====================================================
// 30. MAHSULOTNI SAQLASH
// =====================================================

const productForm = document.getElementById("productForm");

if (productForm) {
    productForm.addEventListener("submit", function(e) {
        e.preventDefault();

        if (!adminLoggedIn) return;

        const categoryInput = document.getElementById("productCategory");
        const nameInput = document.getElementById("productName");
        const brandInput = document.getElementById("productBrand");
        const priceInput = document.getElementById("productPrice");
        const memoryInput = document.getElementById("productMemory");
        const colorInput = document.getElementById("productColor");
        const descriptionInput = document.getElementById("productDescription");

        if (
            !categoryInput ||
            !nameInput ||
            !brandInput ||
            !priceInput
        ) {
            alert("Mahsulot formasi maydonlari topilmadi!");
            return;
        }

        const productData = {
            category: categoryInput.value,
            name: nameInput.value.trim(),
            brand: brandInput.value,
            price: Number(priceInput.value),
            image: selectedProductImage,

            memory: memoryInput
                ? memoryInput.value.trim()
                : "",

            color: colorInput
                ? colorInput.value.trim()
                : "",

            description: descriptionInput
                ? descriptionInput.value.trim()
                : ""
        };

        if (
            !productData.category ||
            !productData.name ||
            !productData.brand ||
            !Number.isFinite(productData.price) ||
            productData.price <= 0
        ) {
            alert(
                "Kategoriya, mahsulot nomi, brend va narxni to‘g‘ri kiriting!"
            );
            return;
        }

        // Tahrirlash paytida eski rasmni saqlash.

        if (!productData.image && editingProductId !== null) {
            const oldProduct = products.find(
                p => Number(p.id) === Number(editingProductId)
            );

            if (oldProduct) {
                productData.image = oldProduct.image;
            }
        }

        if (!productData.image) {
            productData.image =
                "https://placehold.co/400x300/14243a/ffffff?text=ZIYO+MOBILE";
        }

        const previousProducts = [...products];

        if (editingProductId !== null) {
            const index = products.findIndex(
                p => Number(p.id) === Number(editingProductId)
            );

            if (index === -1) {
                alert("Tahrirlanayotgan mahsulot topilmadi!");
                return;
            }

            products[index] = {
                ...products[index],
                ...productData
            };

        } else {
            productData.id = getNextProductId();
            products.push(productData);
        }

        const saved = saveProducts();

        if (!saved) {
            products = previousProducts;
            return;
        }

        renderProducts();
        renderAdminProducts();
        updateDashboard();
        applyFilters();

        if (editingProductId !== null) {
            alert("Mahsulot muvaffaqiyatli tahrirlandi!");
        } else {
            alert("Yangi mahsulot muvaffaqiyatli qo‘shildi!");
        }

        closeProductForm();

        editingProductId = null;
    });
}


// =====================================================
// 31. MAHSULOTNI TAHRIRLASH
// =====================================================

function editProduct(id) {
    if (!adminLoggedIn) return;

    const product = products.find(
        p => Number(p.id) === Number(id)
    );

    if (!product) return;

    editingProductId = product.id;
    selectedProductImage = "";

    document.getElementById("editProductId").value = product.id;

    document.getElementById("productCategory").value =
        product.category || "Telefonlar";

    document.getElementById("productName").value = product.name;
    document.getElementById("productBrand").value = product.brand;
    document.getElementById("productPrice").value = product.price;

    const imageInput = document.getElementById("productImage");

    if (imageInput) {
        imageInput.value = "";
    }

    document.getElementById("productMemory").value =
        product.memory || "";

    document.getElementById("productColor").value =
        product.color || "";

    document.getElementById("productDescription").value =
        product.description || "";

    document.getElementById("productFormTitle").textContent =
        "Mahsulotni tahrirlash";

    const preview = document.getElementById("productImagePreview");

    if (preview) {
        preview.src = product.image;
        preview.style.display = "block";
    }

    const overlay = document.getElementById("productFormOverlay");
    const modal = document.getElementById("productFormModal");

    if (overlay) overlay.style.display = "block";
    if (modal) modal.style.display = "block";

    requestAnimationFrame(() => {
        if (overlay) overlay.classList.add("active");
        if (modal) modal.classList.add("active");
    });
}


// =====================================================
// 32. MAHSULOTNI O'CHIRISH
// =====================================================

function deleteProduct(id) {
    if (!adminLoggedIn) return;

    const product = products.find(
        p => Number(p.id) === Number(id)
    );

    if (!product) return;

    const confirmDelete = confirm(
        product.name + " mahsulotini o‘chirmoqchimisiz?"
    );

    if (!confirmDelete) return;

    const previousProducts = products;
    const previousCart = cart;

    products = products.filter(
        p => Number(p.id) !== Number(id)
    );

    cart = cart.filter(
        item => Number(item.id) !== Number(id)
    );

    if (!saveProducts()) {
        products = previousProducts;
        cart = previousCart;
        return;
    }

    if (!saveCart()) {
        products = previousProducts;
        cart = previousCart;

        saveProducts();
        return;
    }

    renderProducts();
    updateCart();
    renderAdminProducts();
    updateDashboard();
    applyFilters();

    alert("Mahsulot o‘chirildi!");
}


// =====================================================
// 33. ADMIN BUYURTMALAR JADVALI
// =====================================================

function renderAdminOrders() {
    const table = document.getElementById("adminOrdersTable");

    if (!table) return;

    if (orders.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="9" class="empty-admin">
                    Hozircha buyurtmalar mavjud emas.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = orders.map(order => {
        const items = (order.items || []).map(item =>
            `${escapeHTML(item.name)} (${Number(item.quantity)} dona)`
        ).join(", ");

        const note = order.note
            ? escapeHTML(order.note)
            : "Izoh qoldirilmagan";

        return `
            <tr>
                <td>#${escapeHTML(order.id)}</td>

                <td>${escapeHTML(order.customer || "")}</td>

                <td>${escapeHTML(order.phone || "")}</td>

                <td>${items}</td>

                <td>${formatPrice(order.total)} so‘m</td>

                <td>${escapeHTML(order.date || "")}</td>

                <td class="order-note-cell">
                    ${note}
                </td>

                <td>
                    <select
                        class="status-select"
                        onchange="changeOrderStatus(${Number(order.id)}, this.value)">

                        <option
                            value="Kutilmoqda"
                            ${order.status === "Kutilmoqda" ? "selected" : ""}>
                            Kutilmoqda
                        </option>

                        <option
                            value="Jarayonda"
                            ${order.status === "Jarayonda" ? "selected" : ""}>
                            Jarayonda
                        </option>

                        <option
                            value="Yetkazildi"
                            ${order.status === "Yetkazildi" ? "selected" : ""}>
                            Yetkazildi
                        </option>

                        <option
                            value="Bekor qilindi"
                            ${order.status === "Bekor qilindi" ? "selected" : ""}>
                            Bekor qilindi
                        </option>
                    </select>
                </td>

                <td>
                    <button
                        class="table-btn delete-btn"
                        onclick="deleteOrder(${Number(order.id)})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


// =====================================================
// 34. BUYURTMA HOLATINI O'ZGARTIRISH
// =====================================================

function changeOrderStatus(id, status) {
    if (!adminLoggedIn) return;

    const allowedStatuses = [
        "Kutilmoqda",
        "Jarayonda",
        "Yetkazildi",
        "Bekor qilindi"
    ];

    if (!allowedStatuses.includes(status)) {
        alert("Noto‘g‘ri buyurtma holati!");
        renderAdminOrders();
        return;
    }

    const order = orders.find(
        o => Number(o.id) === Number(id)
    );

    if (!order) return;

    const previousStatus = order.status;

    order.status = status;

    if (!saveOrders()) {
        order.status = previousStatus;
        renderAdminOrders();
        return;
    }

    renderAdminOrders();
    updateDashboard();

    alert("Buyurtma holati yangilandi!");
}


// =====================================================
// 35. BUYURTMANI O'CHIRISH
// =====================================================

function deleteOrder(id) {
    if (!adminLoggedIn) return;

    const confirmDelete = confirm(
        "Ushbu buyurtmani o‘chirmoqchimisiz?"
    );

    if (!confirmDelete) return;

    const previousOrders = orders;

    orders = orders.filter(
        o => Number(o.id) !== Number(id)
    );

    if (!saveOrders()) {
        orders = previousOrders;
        return;
    }

    renderAdminOrders();
    updateDashboard();

    alert("Buyurtma o‘chirildi!");
}


// =====================================================
// 36. DASHBOARD GRAFIK FILTRI
// =====================================================

const salesPeriod = document.getElementById("salesPeriod");

if (salesPeriod) {
    salesPeriod.addEventListener("change", function() {
        renderSalesChart();
    });
}


// =====================================================
// 37. GRAFIKNI OYNANI O'ZGARTIRGANDA YANGILASH
// =====================================================

let chartResizeTimeout = null;

window.addEventListener("resize", function() {
    if (!adminLoggedIn) return;

    clearTimeout(chartResizeTimeout);

    chartResizeTimeout = window.setTimeout(() => {
        const dashboardPage = document.getElementById("dashboardPage");

        if (
            dashboardPage &&
            dashboardPage.classList.contains("active")
        ) {
            renderSalesChart();
        }
    }, 150);
});


// =====================================================
// 38. SAYTNI ISHGA TUSHIRISH
// =====================================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
}


const sortSelect = document.getElementById("sortSelect");

if (sortSelect) {
    sortSelect.addEventListener("change", applyFilters);
}


// Buyurtma formasi.

const orderForm = document.getElementById("orderForm");

if (orderForm) {
    orderForm.addEventListener("submit", submitOrder);
}


// Buyurtma oynasining tashqi fonini bosganda yopish.

const orderOverlay = document.getElementById("orderModalOverlay");

if (orderOverlay) {
    orderOverlay.addEventListener("click", function(event) {
        if (event.target === orderOverlay) {
            closeOrderModal();
        }
    });
}


// Dastlabki ma'lumotlarni chiqarish.

renderProducts();
updateCart();


// =====================================================
// 39. ESC TUGMASI BILAN OCHIQ OYNALARNI YOPISH
// =====================================================

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeModals();
        closeProductForm();
    }
});
