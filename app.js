// ===== MARKETPLACE DATA =====
const products = [
    // VPN Services
    {
        id: 1,
        name: "NordVPN Premium",
        category: "vpn",
        price: 3.99,
        image: "🛡️",
        description: "1 Year subscription - Military-grade encryption",
        stock: 50,
        rating: "4.9/5 (250 reviews)"
    },
    {
        id: 2,
        name: "ExpressVPN Account",
        category: "vpn",
        price: 2.99,
        image: "🔒",
        description: "6 Month access - Ultra-fast servers globally",
        stock: 35,
        rating: "4.8/5 (180 reviews)"
    },
    {
        id: 3,
        name: "Surfshark VPN",
        category: "vpn",
        price: 2.49,
        image: "🌊",
        description: "3 Month subscription - Unlimited simultaneous connections",
        stock: 60,
        rating: "4.7/5 (200 reviews)"
    },
    
    // Phone Numbers
    {
        id: 4,
        name: "Google Voice Number",
        category: "phone",
        price: 4.99,
        image: "📱",
        description: "US-based number - Unlimited calls & texts",
        stock: 25,
        rating: "4.9/5 (320 reviews)"
    },
    {
        id: 5,
        name: "TextPlus Account",
        category: "phone",
        price: 1.99,
        image: "💬",
        description: "Premium texting service - No ads",
        stock: 40,
        rating: "4.6/5 (150 reviews)"
    },
    {
        id: 6,
        name: "Canada Phone Number",
        category: "phone",
        price: 3.49,
        image: "🇨🇦",
        description: "Canadian number - Perfect for business",
        stock: 15,
        rating: "4.8/5 (95 reviews)"
    },
    
    // Gaming Services
    {
        id: 7,
        name: "Game Pass Ultimate",
        category: "gaming",
        price: 5.99,
        image: "🎮",
        description: "3 Month access - 500+ games included",
        stock: 30,
        rating: "4.9/5 (400 reviews)"
    },
    {
        id: 8,
        name: "PlayStation Plus",
        category: "gaming",
        price: 4.49,
        image: "🎯",
        description: "12 Month membership - Online gaming & exclusive deals",
        stock: 45,
        rating: "4.8/5 (300 reviews)"
    },
    {
        id: 9,
        name: "Nintendo Switch Online",
        category: "gaming",
        price: 2.99,
        image: "🕹️",
        description: "1 Year subscription - Online play & NES/SNES games",
        stock: 50,
        rating: "4.7/5 (220 reviews)"
    },
    
    // Streaming Services
    {
        id: 10,
        name: "Netflix Premium",
        category: "streaming",
        price: 4.99,
        image: "🎬",
        description: "4K + 4 simultaneous screens",
        stock: 60,
        rating: "4.9/5 (500 reviews)"
    },
    {
        id: 11,
        name: "Spotify Premium",
        category: "streaming",
        price: 3.99,
        image: "🎵",
        description: "6 Month - Ad-free music & podcasts",
        stock: 55,
        rating: "4.9/5 (450 reviews)"
    },
    {
        id: 12,
        name: "Disney+ Bundle",
        category: "streaming",
        price: 5.49,
        image: "✨",
        description: "Disney+, Hulu & ESPN+ - 1 Year",
        stock: 40,
        rating: "4.8/5 (280 reviews)"
    }
];

// ===== DOM ELEMENTS =====
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const modalOverlay = document.getElementById('modalOverlay');
const productModal = document.getElementById('productModal');
const authModal = document.getElementById('authModal');
const searchInput = document.getElementById('searchInput');
const searchSubmit = document.getElementById('searchSubmit');
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const authBtn = document.getElementById('authBtn');
const authBtnClose = document.getElementById('authModalClose');
const shopBtn = document.getElementById('shopBtn');
const sortBy = document.getElementById('sortBy');
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const categoryCards = document.querySelectorAll('.category-card');

// ===== STATE MANAGEMENT =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let selectedProduct = null;
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let currentFilter = 'all';

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCart();
    setupEventListeners();
    updateAuthButton();
});

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    modalOverlay.addEventListener('click', closeAllModals);
    document.getElementById('modalClose').addEventListener('click', closeProductModal);
    authBtnClose.addEventListener('click', closeAuthModal);
    authBtn.addEventListener('click', openAuthModal);
    searchToggle.addEventListener('click', toggleSearch);
    searchSubmit.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    shopBtn.addEventListener('click', () => {
        document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
    });
    sortBy.addEventListener('change', (e) => {
        sortProducts(e.target.value);
    });
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            filterByCategory(card.dataset.category);
        });
    });
    document.getElementById('authFormElement').addEventListener('submit', handleAuth);
    document.getElementById('decreaseQty').addEventListener('click', decreaseQuantity);
    document.getElementById('increaseQty').addEventListener('click', increaseQuantity);
    document.getElementById('addToCartModal').addEventListener('click', addToCart);
    checkoutBtn.addEventListener('click', handleCheckout);
}

// ===== RENDER PRODUCTS =====
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="product-rating">${product.rating}</div>
                    </div>
                    <button class="quick-add-btn" data-id="${product.id}">Add</button>
                </div>
            </div>
        `;
        productCard.addEventListener('click', () => openProductModal(product));
        productsGrid.appendChild(productCard);
    });
}

// ===== MODAL FUNCTIONS =====
function openProductModal(product) {
    selectedProduct = product;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalCategory').textContent = product.category.toUpperCase();
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalStock').textContent = `${product.stock} available`;
    document.getElementById('modalRating').textContent = product.rating;
    document.getElementById('quantityInput').value = 1;
    
    modalOverlay.classList.remove('hidden');
    productModal.classList.remove('hidden');
}

function closeProductModal() {
    modalOverlay.classList.add('hidden');
    productModal.classList.add('hidden');
    selectedProduct = null;
}

function openAuthModal() {
    if (isLoggedIn) {
        logout();
    } else {
        document.getElementById('authTitle').textContent = 'Login';
        document.getElementById('authToggle').innerHTML = "Don't have an account? <a href='#signup' onclick='toggleAuthForm()'>Sign up</a>";
        document.getElementById('signupFields').classList.add('hidden');
        modalOverlay.classList.remove('hidden');
        authModal.classList.remove('hidden');
    }
}

function closeAuthModal() {
    modalOverlay.classList.add('hidden');
    authModal.classList.add('hidden');
}

function closeAllModals() {
    closeProductModal();
    closeAuthModal();
}

// ===== CART FUNCTIONS =====
function openCart() {
    cartSidebar.classList.remove('hidden');
    modalOverlay.classList.remove('hidden');
}

function closeCartSidebar() {
    cartSidebar.classList.add('hidden');
    modalOverlay.classList.add('hidden');
}

function addToCart() {
    if (!selectedProduct) return;
    
    const quantity = parseInt(document.getElementById('quantityInput').value);
    
    const existingItem = cart.find(item => item.id === selectedProduct.id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...selectedProduct, quantity });
    }
    
    saveCart();
    updateCart();
    closeProductModal();
    showNotification(`Added ${quantity}x ${selectedProduct.name} to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                    <small>Qty: ${item.quantity}</small>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ===== QUANTITY CONTROL =====
function decreaseQuantity() {
    const input = document.getElementById('quantityInput');
    if (input.value > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function increaseQuantity() {
    const input = document.getElementById('quantityInput');
    input.value = parseInt(input.value) + 1;
}

// ===== AUTHENTICATION =====
function handleAuth(e) {
    e.preventDefault();
    const email = document.getElementById('emailInput').value;
    const password = document.getElementById('passwordInput').value;
    
    if (!email || !password) {
        showNotification('Please fill all fields', 'error');
        return;
    }
    
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    updateAuthButton();
    closeAuthModal();
    showNotification('Logged in successfully!');
}

function logout() {
    isLoggedIn = false;
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    updateAuthButton();
    showNotification('Logged out successfully!');
}

function updateAuthButton() {
    authBtn.textContent = isLoggedIn ? 'Logout' : 'Login';
}

function toggleAuthForm() {
    const signupFields = document.getElementById('signupFields');
    const authTitle = document.getElementById('authTitle');
    const toggle = document.getElementById('authToggle');
    
    if (authTitle.textContent === 'Login') {
        authTitle.textContent = 'Sign Up';
        signupFields.classList.remove('hidden');
        toggle.innerHTML = "Already have an account? <a href='#login' onclick='toggleAuthForm()'>Login</a>";
    } else {
        authTitle.textContent = 'Login';
        signupFields.classList.add('hidden');
        toggle.innerHTML = "Don't have an account? <a href='#signup' onclick='toggleAuthForm()'>Sign up</a>";
    }
}

// ===== SEARCH & FILTER =====
function toggleSearch() {
    searchBar.classList.toggle('hidden');
    if (!searchBar.classList.contains('hidden')) {
        searchInput.focus();
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase();
    if (!query) {
        renderProducts(products);
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    
    renderProducts(filtered);
    searchBar.classList.add('hidden');
    searchInput.value = '';
}

function filterByCategory(category) {
    currentFilter = category;
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    renderProducts(filtered);
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
}

// ===== SORTING =====
function sortProducts(sortType) {
    let sorted = [...(currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter))];
    
    switch(sortType) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sorted.reverse();
            break;
        default:
            break;
    }
    
    renderProducts(sorted);
}

// ===== CHECKOUT =====
function handleCheckout() {
    if (!isLoggedIn) {
        showNotification('Please login to checkout', 'error');
        openAuthModal();
        return;
    }
    
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Simulate payment processing
    showNotification('Processing payment...');
    
    setTimeout(() => {
        showNotification(`Order placed successfully! Total: $${total.toFixed(2)}`);
        cart = [];
        saveCart();
        updateCart();
        closeCartSidebar();
    }, 1500);
}

// ===== NOTIFICATIONS =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            gap: 0.75rem;
            z-index: 999;
            animation: slideInRight 0.3s ease-out;
        }
        
        .notification-success {
            border-left: 4px solid #10b981;
            color: #10b981;
        }
        
        .notification-error {
            border-left: 4px solid #ef4444;
            color: #ef4444;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
            }
            to {
                transform: translateX(0);
            }
        }
    `;
    
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== CONTACT FORM =====
document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Thank you! Your message has been sent.');
    e.target.reset();
});
