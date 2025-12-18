import { products } from './products.js';

// State
let cart = [];
let activeCategory = 'all';

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCountElement = document.getElementById('cartBadge');
const cartCountHeader = document.getElementById('cartCountHeader');
const cartTotalElement = document.getElementById('cartTotal');
const filterTabs = document.querySelectorAll('.tab');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderProducts();
    setupEventListeners();
});

// Render Products
function renderProducts() {
    productGrid.innerHTML = '';

    const filteredProducts = activeCategory === 'all'
        ? products
        : products.filter(p => p.category === activeCategory);

    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 100}ms`;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="card-image">
            <div class="card-details">
                <span class="card-category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="card-footer">
                    <span class="price">$${product.price.toFixed(2)}</span>
                    <button class="add-btn" data-id="${product.id}">
                        <i data-lucide="plus"></i>
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });

    // Re-initialize icons for new elements
    lucide.createIcons();

    // Add event listeners to new buttons
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            addToCart(id);
        });
    });
}

// Cart Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    cart.push(product);
    updateCartUI();
    openCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    // Update Counts
    cartCountElement.textContent = cart.length;
    cartCountHeader.textContent = cart.length;

    // Update Total
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalElement.textContent = '$' + total.toFixed(2);

    // Render Items
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-state">Your cart is empty</div>';
    } else {
        cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <span class="item-price">$${item.price.toFixed(2)}</span>
                    <button class="remove-btn" data-index="${index}">Remove</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        // Add remove listeners
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                removeFromCart(index);
            });
        });
    }
}

// UI Logic
function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

function setupEventListeners() {
    // Cart Toggles
    cartToggle.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    // Filter Tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            filterTabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked
            tab.classList.add('active');
            // Update state
            activeCategory = tab.dataset.filter;
            renderProducts();
        });
    });
}
