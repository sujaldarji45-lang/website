// Ensure DOM is fully loaded before executing logic
document.addEventListener('DOMContentLoaded', () => {
       const brandProducts = {
    nike: [
        { name: "Nike Air Max", image: "images/nike/nike1.jpg" },
        { name: "Nike Air Force 1", image: "images/nike/nike2.jpg" },
        { name: "Nike Dunk Low", image: "images/nike/nike3.jpg" },
        { name: "Nike React Infinity", image: "images/nike/nike4.jpg" },
        { name: "Nike ZoomX Vaporfly", image: "images/nike/nike5.jpg" },
        { name: "Nike Air Jordan 1", image: "images/nike/nike6.jpg" },
        { name: "Nike Air Presto", image: "images/nike/nike7.jpg" },
        { name: "Nike Air Zoom Pegasus", image: "images/nike/nike8.jpg" },
        { name: "Nike Air Max 270", image: "images/nike/nike9.jpg" },
        { name: "Nike Blazer Mid", image: "images/nike/nike10.jpg" },
        { name: "Nike Air VaporMax", image: "images/nike/nike11.jpg" },
        { name: "Nike Air Max Plus", image: "images/nike/nike12.jpg" },
        { name: "Nike Air Force 1 Shadow", image: "images/nike/nike13.jpg" },
        { name: "Nike Air Zoom Alphafly", image: "images/nike/nike14.jpg" },
        { name: "Nike Air Max 90", image: "images/nike/nike15.jpg" }
    ],

    adidas: [
        { name: "Adidas Ultraboost", image: "images/adidas/adidas1.jpg" },
        { name: "Adidas NMD R1", image: "images/adidas/adidas2.jpg" },
        { name: "Adidas Superstar", image: "images/adidas/adidas3.jpg" },
        { name: "Adidas Yeezy Boost", image: "images/adidas/adidas4.jpg" },
        { name: "Adidas Gazelle", image: "images/adidas/adidas5.jpg" },
        { name: "Adidas Stan Smith", image: "images/adidas/adidas6.jpg" },
        { name: "Adidas Samba", image: "images/adidas/adidas7.jpg" },
        { name: "Adidas ZX Flux", image: "images/adidas/adidas8.jpg" },
        { name: "Adidas Deerupt", image: "images/adidas/adidas9.jpg" },
        { name: "Adidas Continental 80", image: "images/adidas/adidas10.jpg" },
        { name: "Adidas Pureboost", image: "images/adidas/adidas11.jpg" },
        { name: "Adidas Adilette Slides", image: "images/adidas/adidas12.jpg" },
        { name: "Adidas Prophere", image: "images/adidas/adidas13.jpg" },
        { name: "Adidas Alphabounce", image: "images/adidas/adidas14.jpg" },
        { name: "Adidas Forum Low", image: "images/adidas/adidas15.jpg" }
    ],

    puma: [
        { name: "Puma RS-X", image: "images/puma/puma1.jpg" },
        { name: "Puma Suede Classic", image: "images/puma/puma2.jpg" },
        { name: "Puma Future Rider", image: "images/puma/puma3.jpg" },
        { name: "Puma Cali", image: "images/puma/puma4.jpg" },
        { name: "Puma Thunder Spectra", image: "images/puma/puma5.jpg" },
        { name: "Puma Roma", image: "images/puma/puma6.jpg" },
        { name: "Puma Basket", image: "images/puma/puma7.jpg" },
        { name: "Puma Cell Alien", image: "images/puma/puma8.jpg" },
        { name: "Puma Blaze of Glory", image: "images/puma/puma9.jpg" },
        { name: "Puma Disc Blaze", image: "images/puma/puma10.jpg" },
        { name: "Puma RS-0", image: "images/puma/puma11.jpg" },
        { name: "Puma Clyde", image: "images/puma/puma12.jpg" },
        { name: "Puma Basket Heart", image: "images/puma/puma13.jpg" },
        { name: "Puma Roma Amor", image: "images/puma/puma14.jpg" },
        { name: "Puma Future Rider Play On", image: "images/puma/puma15.jpg" }
    ],

    reebok: [
        { name: "Reebok Classic Leather", image: "images/reebok/reebok1.jpg" },
        { name: "Reebok Club C 85", image: "images/reebok/reebok2.jpg" },
        { name: "Reebok Zig Kinetica", image: "images/reebok/reebok3.jpg" },
        { name: "Reebok Nano X", image: "images/reebok/reebok4.jpg" },
        { name: "Reebok Instapump Fury", image: "images/reebok/reebok5.jpg" },
        { name: "Reebok DMX Series 2200", image: "images/reebok/reebok6.jpg" },
        { name: "Reebok Aztrek", image: "images/reebok/reebok7.jpg" },
        { name: "Reebok Classic Nylon", image: "images/reebok/reebok8.jpg" },
        { name: "Reebok Workout Plus", image: "images/reebok/reebok9.jpg" },
        { name: "Reebok DMX Run 10", image: "images/reebok/reebok10.jpg" },
        { name: "Reebok Club C Revenge", image: "images/reebok/reebok11.jpg" },
        { name: "Reebok ZigTech", image: "images/reebok/reebok12.jpg" },
        { name: "Reebok Classic Harman Run", image: "images/reebok/reebok13.jpg" },
        { name: "Reebok DMX Trail Shadow", image: "images/reebok/reebok14.jpg" },
        { name: "Reebok Instapump Fury OG", image: "images/reebok/reebok15.jpg" }
    ],

    newbalance: [
        { name: "New Balance 990v5", image: "images/newbalance/newbalance1.jpg" },
        { name: "New Balance 574", image: "images/newbalance/newbalance2.jpg" },
        { name: "New Balance 997H", image: "images/newbalance/newbalance3.jpg" },
        { name: "New Balance 1080v11", image: "images/newbalance/newbalance4.jpg" },
        { name: "New Balance 327", image: "images/newbalance/newbalance5.jpg" },
        { name: "New Balance 1500", image: "images/newbalance/newbalance6.jpg" },
        { name: "New Balance 860v11", image: "images/newbalance/newbalance7.jpg" },
        { name: "New Balance Fresh Foam Hierro v6", image: "images/newbalance/newbalance8.jpg" },
        { name: "New Balance 990v4", image: "images/newbalance/newbalance9.jpg" },
        { name: "New Balance 5740", image: "images/newbalance/newbalance10.jpg" },
        { name: "New Balance 1080v10", image: "images/newbalance/newbalance11.jpg" },
        { name: "New Balance 997S", image: "images/newbalance/newbalance12.jpg" },
        { name: "New Balance 990v3", image: "images/newbalance/newbalance13.jpg" },
        { name: "New Balance 1500 Made in UK", image: "images/newbalance/newbalance14.jpg" },
        { name: "New Balance Fresh Foam 1080v9", image: "images/newbalance/newbalance15.jpg" }
    ],

    vans: [
        { name: "Vans Old Skool", image: "images/vans/vans1.jpg" },
        { name: "Vans Authentic", image: "images/vans/vans2.jpg" },
        { name: "Vans Sk8-Hi", image: "images/vans/vans3.jpg" },
        { name: "Vans Era", image: "images/vans/vans4.jpg" },
        { name: "Vans Slip-On", image: "images/vans/vans5.jpg" },
        { name: "Vans UltraRange", image: "images/vans/vans6.jpg" },
        { name: "Vans Old Skool Platform", image: "images/vans/vans7.jpg" },
        { name: "Vans Classic Slip-On Platform", image: "images/vans/vans8.jpg" },
        { name: "Vans Sk8-Hi MTE", image: "images/vans/vans9.jpg" },
        { name: "Vans Era 95 DX", image: "images/vans/vans10.jpg" },
        { name: "Vans Authentic Platform", image: "images/vans/vans11.jpg" },
        { name: "Vans Old Skool DX", image: "images/vans/vans12.jpg" },
        { name: "Vans Slip-On Pro", image: "images/vans/vans13.jpg" },
        { name: "Vans UltraRange EXO SE", image: "images/vans/vans14.jpg" },
        { name: "Vans Sk8-Hi Reissue", image: "images/vans/vans15.jpg" }
    ],

    converse: [
        { name: "Converse Chuck Taylor All Star", image: "images/converse/converse1.jpg" },
        { name: "Converse One Star", image: "images/converse/converse2.jpg" },
        { name: "Converse Jack Purcell", image: "images/converse/converse3.jpg" },
        { name: "Converse Chuck 70", image: "images/converse/converse4.jpg" },
        { name: "Converse Pro Leather", image: "images/converse/converse5.jpg" },
        { name: "Converse All Star Pro BB", image: "images/converse/converse6.jpg" },
        { name: "Converse Run Star Hike", image: "images/converse/converse7.jpg" },
        { name: "Converse Chuck Taylor All Star Lift", image: "images/converse/converse8.jpg" },
        { name: "Converse One Star Platform", image: "images/converse/converse9.jpg" },
        { name: "Converse Chuck Taylor All Star High Top", image: "images/converse/converse10.jpg" },
        { name: "Converse Jack Purcell Platform", image: "images/converse/converse11.jpg" },
        { name: "Converse Chuck 70 Renew", image: "images/converse/converse12.jpg" },
        { name: "Converse Pro Leather Low Top", image: "images/converse/converse13.jpg" },
        { name: "Converse Run Star Motion", image: "images/converse/converse14.jpg" },
        { name: "Converse Chuck Taylor All Star Ox", image: "images/converse/converse15.jpg" }
    ],

    asics: [
        { name: "Asics Gel-Kayano 27", image: "images/asics/asics1.jpg" },
        { name: "Asics Gel-Nimbus 23", image: "images/asics/asics2.jpg" },
        { name: "Asics Gel-Cumulus 23", image: "images/asics/asics3.jpg" },
        {   name: "Asics Gel-Quantum 360", image: "images/asics/asics4.jpg" },
        { name: "Asics Gel-DS Trainer 26", image: "images/asics/asics5.jpg" },
        { name: "Asics Gel-Kinsei Blast", image: "images/asics/asics6.jpg" },
        { name: "Asics Gel-Venture 7", image: "images/asics/asics7.jpg" },
        { name: "Asics Gel-Excite 7", image: "images/asics/asics8.jpg" },
        { name: "Asics Gel-Fujitrabuco 8", image: "images/asics/asics9.jpg" },
        { name: "Asics Gel-Kayano 27 Lite-Show", image: "images/asics/asics10.jpg" },
        { name: "Asics Gel-Nimbus Lite-Show", image: "images/asics/asics11.jpg" },
        { name: "Asics Gel-Cumulus Lite-Show", image: "images/asics/asics12.jpg" },
        { name: "Asics Gel-Quantum 360 Shift", image: "images/asics/asics13.jpg" },
        { name: "Asics Gel-DS Trainer 26 Lite-Show", image: "images/asics/asics14.jpg" },
        { name: "Asics Gel-Kinsei Blast Lite-Show", image: "images/asics/asics15.jpg" }
    ],

    fila: [
        { name: "Fila Disruptor II", image: "images/fila/fila1.jpg" },
        { name: "Fila Ray Tracer", image: "images/fila/fila2.jpg" },
        { name: "Fila Mindblower", image: "images/fila/fila3.jpg" },
        { name: "Fila Original Fitness", image: "images/fila/fila4.jpg" },
        { name: "Fila Grant Hill 2", image: "images/fila/fila5.jpg" },
        { name: "Fila Spaghetti", image: "images/fila/fila6.jpg" },
        { name: "Fila Cage", image: "images/fila/fila7.jpg" },
        { name: "Fila Renno", image: "images/fila/fila8.jpg" },
        { name: "Fila MB Heritage", image: "images/fila/fila9.jpg" },
        { name: "Fila Disruptor SD", image: "images/fila/fila10.jpg" },
        { name: "Fila Ray Tracer SD", image: "images/fila/fila11.jpg" },
        { name: "Fila Mindblower SD", image: "images/fila/fila12.jpg" },
        { name: "Fila Original Fitness SD", image: "images/fila/fila13.jpg" },
        { name: "Fila Grant Hill 2 SD", image: "images/fila/fila14.jpg" },
        { name: "Fila Spaghetti SD", image: "images/fila/fila15.jpg" }
    ],

    underarmour: [
        { name: "Under Armour HOVR Phantom 2", image: "images/underarmour/underarmour1.jpg" },
        { name: "Under Armour Curry 7", image: "images/underarmour/underarmour2.jpg" },
        { name: "Under Armour HOVR Sonic 3", image: "images/underarmour/underarmour3.jpg" },
        { name: "Under Armour Project Rock 4", image: "images/underarmour/underarmour4.jpg" },
        { name: "Under Armour HOVR Machina", image: "images/underarmour/underarmour5.jpg" },
        { name: "Under Armour Curry Flow 8", image: "images/underarmour/underarmour6.jpg" },
        { name: "Under Armour HOVR Phantom SE", image: "images/underarmour/underarmour7.jpg" },
        { name: "Under Armour Curry 8", image: "images/underarmour/underarmour8.jpg" },
        { name: "Under Armour HOVR Sonic 3 SE", image: "images/underarmour/underarmour9.jpg" },
        { name: "Under Armour Project Rock 5", image: "images/underarmour/underarmour10.jpg" },
        { name: "Under Armour HOVR Machina SE", image: "images/underarmour/underarmour11.jpg" },
        { name: "Under Armour Curry Flow 9", image: "images/underarmour/underarmour12.jpg" },
        { name: "Under Armour HOVR Phantom 2 SE", image: "images/underarmour/underarmour13.jpg" },
        { name: "Under Armour Curry 7 Low", image: "images/underarmour/underarmour14.jpg" },
        { name: "Under Armour HOVR Sonic 3 Low", image: "images/underarmour/underarmour15.jpg" }
    ]
};

const fallbackImgBase = 'images/default.jpg';
    // --- State & Mock Data ---
    const brands = [
        { id: 'nike', name: 'Nike', icon: 'ri-netease-cloud-music-fill', color: '#ef4444' }, 
        { id: 'adidas', name: 'Adidas', icon: 'ri-bubble-chart-fill', color: 'var(--text-main)' },
        { id: 'puma', name: 'Puma', icon: 'ri-blaze-fill', color: '#eab308' },
        { id: 'reebok', name: 'Reebok', icon: 'ri-shape-polygon-fill', color: '#0ea5e9' },
        { id: 'newbalance', name: 'New Balance', icon: 'ri-font-size', color: '#64748b' },
        { id: 'vans', name: 'Vans', icon: 'ri-vimeo-fill', color: '#ef4444' },
        { id: 'converse', name: 'Converse', icon: 'ri-star-fill', color: 'var(--text-main)' },
        { id: 'asics', name: 'Asics', icon: 'ri-a-b', color: '#3b82f6' },
        { id: 'fila', name: 'Fila', icon: 'ri-font-color', color: '#4f46e5' },
        { id: 'underarmour', name: 'Under Armour', icon: 'ri-shield-fill', color: '#94a3b8' }
    ];

    // Placeholder image base URL from unsplash source (using generic shoe queries)
    const imgBase = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80'; // fallback
    const images = [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
        'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80',
        'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400&q=80',
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&q=80',
        'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=400&q=80',
        'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80',
        'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80',
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&q=80'
    ];

    // Generate products for a brand
   const generateProducts = (brandId) => {
    const items = brandProducts[brandId];

    if (!items || items.length === 0) {
        console.error("No products found for:", brandId);
        return [];
    }

    return items.map((item, index) => ({
        id: `${brandId}-prod-${index}`,
        name: item.name,
        price: Math.floor(Math.random() * 15000) + 2000,
        image: item.image
    }));
};

    let cart = [];

    // --- DOM Elements ---
    const dom = {
        views: {
            entrance: document.getElementById('view-entrance'),
            main: document.getElementById('view-main'),
            success: document.getElementById('view-success')
        },
        sections: {
            brands: document.getElementById('section-brands'),
            products: document.getElementById('section-products')
        },
        grids: {
            brands: document.getElementById('brands-grid'),
            products: document.getElementById('products-grid')
        },
        sidebar: {
            overlay: document.getElementById('cart-overlay'),
            panel: document.getElementById('cart-sidebar'),
            itemsContainer: document.getElementById('cart-items'),
            totalPrice: document.getElementById('cart-total-price'),
            badge: document.getElementById('cart-badge'),
            btnBuyNow: document.getElementById('btn-buy-now')
        },
        checkout: {
            overlay: document.getElementById('checkout-overlay'),
            form: document.getElementById('checkout-form'),
            options: document.querySelectorAll('.pay-opt'),
            subtotal: document.getElementById('bill-sub'),
            tax: document.getElementById('bill-tax'),
            grand: document.getElementById('bill-grand')
        },
        buttons: {
            enter: document.getElementById('btn-enter'),
            cartToggle: document.getElementById('btn-cart-toggle'),
            themeToggle: document.getElementById('btn-theme-toggle'),
            closeCart: document.getElementById('btn-close-cart'),
            backBrands: document.getElementById('btn-back-brands'),
            closeCheckout: document.getElementById('btn-close-checkout'),
            home: document.getElementById('btn-home'),
            navHome: document.getElementById('nav-home')
        },
        texts: {
            currentBrandTitile: document.getElementById('current-brand-title')
        },
        toastContainer: document.getElementById('toast-container')
    };



    const switchView = (hideId, showId) => {
        Object.values(dom.views).forEach(v => {
            v.classList.remove('active');
            v.classList.add('hidden');
        });
        dom.views[showId].classList.remove('hidden');
        dom.views[showId].classList.add('active');
    };

    const toggleSection = (showSection) => {
        dom.sections.brands.classList.remove('active-section');
        dom.sections.brands.classList.add('hidden-section');
        dom.sections.products.classList.remove('active-section');
        dom.sections.products.classList.add('hidden-section');

        dom.sections[showSection].classList.remove('hidden-section');
        dom.sections[showSection].classList.add('active-section');
    };


    // --- Core Logic & Renders ---

    // 1. Render Brand Cards
    const renderBrands = () => {
        dom.grids.brands.innerHTML = '';
        brands.forEach(brand => {
            const card = document.createElement('div');
            card.className = 'card brand-card';
            card.innerHTML = `
                <i class="${brand.icon} brand-icon" style="color: ${brand.color}"></i>
                <div class="brand-name-card">${brand.name}</div>
            `;
            card.addEventListener('click', () => showBrandProducts(brand));
            dom.grids.brands.appendChild(card);
        });
    };

    // 2. Render Products for specific brand
    const showBrandProducts = (brand) => {
        dom.texts.currentBrandTitile.textContent = `${brand.name} Collection`;
        const products = generateProducts(brand.id, brand.name);

        dom.grids.products.innerHTML = '';
        products.forEach((prod, index) => {
            const card = document.createElement('div');
            card.className = 'card product-card';

            // Stagger animation based on index
            card.style.animation = `fadeIn 0.5s ${index * 0.05}s both`;
       card.innerHTML = `
    <div class="product-img-container">
        <img src="${prod.image}" class="product-img" alt="${prod.name}" loading="lazy">

        <div class="size-overlay">
            <button class="size-option">6</button>
            <button class="size-option">7</button>
            <button class="size-option">8</button>
            <button class="size-option">9</button>
            <button class="size-option">10</button>
        </div>
    </div>

    <div class="product-info">
        <h4 class="product-title">${prod.name}</h4>
        <div class="product-price">₹${prod.price.toLocaleString('en-IN')}</div>
        <button class="btn-add-cart" 
    data-id="${prod.id}"
    data-name="${prod.name}"
    data-price="${prod.price}"
    data-img="${prod.image}"
    data-size="">
            Add to Cart <i class="ri-shopping-cart-line"></i>
        </button>
    </div>
`;
const btn = card.querySelector('.btn-add-cart');
const sizeOptions = card.querySelectorAll('.size-option');

let selectedSize = null;

sizeOptions.forEach(size => {
    size.addEventListener('click', () => {
        sizeOptions.forEach(s => s.classList.remove('active'));
        size.classList.add('active');

        selectedSize = size.textContent;
        btn.dataset.size = selectedSize;
    });
});

            // Attach event listener to button
           btn.addEventListener('click', (e) => {

    // 🚫 BLOCK if no size selected
    if (!btn.dataset.size) {
        alert('⚠️ Please select size before adding to cart');
        return;
    }

    // ✅ Add with size
    addToCart({
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: parseInt(btn.dataset.price),
        image: btn.dataset.img,
        size: btn.dataset.size
    });

    // UI feedback (same as your existing)
    btn.innerHTML = `Added! <i class="ri-check-line"></i>`;
    btn.style.background = 'var(--success)';
    btn.style.color = '#fff';
    showToast(`Added ${btn.dataset.name} (Size ${btn.dataset.size})`);

    setTimeout(() => {
        btn.innerHTML = `Add to Cart <i class="ri-shopping-cart-line"></i>`;
        btn.style.background = '';
        btn.style.color = '';
    }, 1500);
});

            dom.grids.products.appendChild(card);
        });

        toggleSection('products');
    };

    // 3. Cart Functions
    const addToCart = (product) => {
        cart.push(product);
        updateCartUI();
    };

    const removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    const updateCartUI = () => {
        // Update badge
        dom.sidebar.badge.textContent = cart.length;

        // Render items
        if (cart.length === 0) {
            dom.sidebar.itemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty. Explore some kicks!</div>';
            dom.sidebar.btnBuyNow.disabled = true;
            dom.sidebar.totalPrice.textContent = '₹0';
            return;
        }

        dom.sidebar.btnBuyNow.disabled = false;
        dom.sidebar.itemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const row = document.createElement('div');
            row.className = 'cart-item';
            row.innerHTML = `
                <img src="${item.image}" class="cart-item-img" alt="Shoe">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                </div>
                <button class="btn-remove-item" data-index="${index}"><i class="ri-delete-bin-line"></i></button>
            `;

            row.querySelector('.btn-remove-item').addEventListener('click', function () {
                removeFromCart(parseInt(this.dataset.index));
            });

            dom.sidebar.itemsContainer.appendChild(row);
        });

        dom.sidebar.totalPrice.textContent = `₹${total.toLocaleString('en-IN')}`;
    };

    const toggleCart = () => {
        const isHidden = dom.sidebar.panel.classList.contains('hidden');
        if (isHidden) {
            dom.sidebar.overlay.classList.remove('hidden');
            dom.sidebar.panel.classList.remove('hidden');
        } else {
            dom.sidebar.overlay.classList.add('hidden');
            dom.sidebar.panel.classList.add('hidden');
        }
    };

    const openCheckout = () => {
        // Close cart sidebar
        dom.sidebar.panel.classList.add('hidden');

        // Calculate bill
        const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
        const tax = Math.round(subtotal * 0.18);
        const grand = subtotal + tax;

        dom.checkout.subtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        dom.checkout.tax.textContent = `₹${tax.toLocaleString('en-IN')}`;
        dom.checkout.grand.textContent = `₹${grand.toLocaleString('en-IN')}`;

        // Show checkout modal overlay
        dom.sidebar.overlay.classList.add('hidden'); // Ensure cart overlay is hidden
        dom.checkout.overlay.classList.remove('hidden');
    };

    const closeCheckout = () => {
        dom.checkout.overlay.classList.add('hidden');
    };

    // 4. Handle Checkout Form
    const handleCheckoutSubmit = (e) => {
        e.preventDefault();

        // Simulate processing Delay
        const btn = dom.checkout.form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> Processing...`;
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;

            // Success
            closeCheckout();

            // Clear cart
            cart = [];
            updateCartUI();

            // Show Success Screen
            switchView('main', 'success');
            triggerConfetti();

        }, 1500);
    };


    // 5. Utility UI
    const triggerConfetti = () => {
        const container = document.querySelector('.confetti-container');
        container.innerHTML = '';
        const colors = ['#38bdf8', '#818cf8', '#10b981', '#fbbf24', '#f472b6'];

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.opacity = Math.random();
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

            // Animate
            const duration = Math.random() * 3 + 2;
            confetti.style.animation = `slideUp ${duration}s linear reverse forwards`;

            container.appendChild(confetti);
        }
    };

    const showToast = (message) => {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        dom.toastContainer.appendChild(toast);

        // it auto removes styling via css animation, let's remove from dom after 3s
        setTimeout(() => {
            if (toast.parentElement) toast.remove();
        }, 3000);
    };

    // --- EVENT LISTENERS ---

    // Entrance
    dom.buttons.enter.addEventListener('click', () => {
        switchView('entrance', 'main');
        renderBrands(); // Initial render
    });

    // Navigation logic (Back button)
    dom.buttons.backBrands.addEventListener('click', () => {
        toggleSection('brands');
    });

    // Nav Home Click
    if(dom.buttons.navHome) {
        dom.buttons.navHome.addEventListener('click', () => {
            switchView('', 'main');
            toggleSection('brands');
            
            // hide any overlays just in case
            dom.sidebar.overlay.classList.add('hidden');
            dom.sidebar.panel.classList.add('hidden');
            dom.checkout.overlay.classList.add('hidden');
            
            // update active state
            const navItems = document.querySelectorAll('.main-nav li');
            if(navItems) navItems.forEach(li => li.classList.remove('active'));
            dom.buttons.navHome.classList.add('active');
        });
    }

    // Theme Toggle Logic
    if (dom.buttons.themeToggle) {
        dom.buttons.themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            
            const icon = document.getElementById('theme-icon');
            if (icon) {
                icon.className = newTheme === 'light' ? 'ri-moon-fill' : 'ri-sun-fill';
            }
        });
    }

    // Cart Sidebar toggle
    dom.buttons.cartToggle.addEventListener('click', toggleCart);
    dom.buttons.closeCart.addEventListener('click', toggleCart);
    dom.sidebar.overlay.addEventListener('click', toggleCart);

    // Buy Now -> Checkout
    dom.sidebar.btnBuyNow.addEventListener('click', openCheckout);
    dom.buttons.closeCheckout.addEventListener('click', closeCheckout);
    dom.checkout.overlay.addEventListener('click', (e) => {
        if (e.target === dom.checkout.overlay) closeCheckout();
    });

    // Payment Option selection UI Toggle
    const qrBox = document.getElementById('qr-code-box');
    dom.checkout.options.forEach(opt => {
        opt.addEventListener('click', function (e) {
            // e.preventDefault(); // prevent default to let radio check via DOM logic
            dom.checkout.options.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;

            if (qrBox) {
                if (radio.value === 'upi') {
                    qrBox.classList.remove('hidden');
                } else {
                    qrBox.classList.add('hidden');
                }
            }
        });
    });

    // Form Submit
    dom.checkout.form.addEventListener('submit', handleCheckoutSubmit);

    // Success Screen Back Home
    dom.buttons.home.addEventListener('click', () => {
        switchView('success', 'main');
        toggleSection('brands');
    });


    // --- Init ---
    // Start strictly in entrance view
    switchView('', 'entrance');

});
