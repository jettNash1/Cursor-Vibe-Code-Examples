import { formatPrice, toast, storage, sanitizeHTML } from './utils.js';

// State
let cart = storage.get('cart', []);

// Constants
const SHIPPING_COST = 9.99;
const FREE_SHIPPING_THRESHOLD = 50;
const TAX_RATE = 0.08; // 8% tax

// DOM Elements
let cartItemsContainer;
let emptyCartState;
let subtotalElement;
let shippingElement;
let taxElement;
let totalElement;
let checkoutBtn;
let cartCountBadge;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    renderCart();
    updateCartCount();
});

function initializeElements() {
    cartItemsContainer = document.getElementById('cart-items');
    emptyCartState = document.getElementById('empty-cart');
    subtotalElement = document.getElementById('subtotal');
    shippingElement = document.getElementById('shipping');
    taxElement = document.getElementById('tax');
    totalElement = document.getElementById('total');
    checkoutBtn = document.getElementById('checkout-btn');
    cartCountBadge = document.getElementById('cart-count');

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            window.location.href = 'checkout.html';
        }
    });
}

// Render cart items
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCartState.style.display = 'flex';
        checkoutBtn.disabled = true;
        updateSummary();
        return;
    }

    cartItemsContainer.style.display = 'block';
    emptyCartState.style.display = 'none';
    checkoutBtn.disabled = false;

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="cart-item-image">
                <img src="${item.image_url}" alt="${sanitizeHTML(item.name)}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-name">${sanitizeHTML(item.name)}</h3>
                <p class="cart-item-price">${formatPrice(item.price)} each</p>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)" aria-label="Decrease quantity">-</button>
                        <input 
                            type="number" 
                            class="quantity-input" 
                            value="${item.quantity}" 
                            min="1" 
                            max="${item.maxStock || 99}"
                            onchange="setQuantity(${index}, this.value)"
                            aria-label="Quantity"
                        >
                        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)" aria-label="Increase quantity">+</button>
                    </div>
                    <button class="btn-remove" onclick="removeItem(${index})" aria-label="Remove item">
                        <span>🗑️</span> Remove
                    </button>
                </div>
            </div>
            <div class="cart-item-total">
                <p class="item-total-price">${formatPrice(item.price * item.quantity)}</p>
            </div>
        </div>
    `).join('');

    updateSummary();
}

// Update item quantity
window.updateQuantity = function(index, change) {
    const item = cart[index];
    const newQuantity = item.quantity + change;

    if (newQuantity < 1) {
        removeItem(index);
        return;
    }

    if (item.maxStock && newQuantity > item.maxStock) {
        toast.warning(`Only ${item.maxStock} available in stock`);
        return;
    }

    item.quantity = newQuantity;
    saveCart();
    renderCart();
    updateCartCount();
};

// Set specific quantity
window.setQuantity = function(index, value) {
    const quantity = parseInt(value);
    const item = cart[index];

    if (isNaN(quantity) || quantity < 1) {
        toast.error('Please enter a valid quantity');
        renderCart(); // Reset to previous value
        return;
    }

    if (item.maxStock && quantity > item.maxStock) {
        toast.warning(`Only ${item.maxStock} available in stock`);
        renderCart(); // Reset to previous value
        return;
    }

    item.quantity = quantity;
    saveCart();
    renderCart();
    updateCartCount();
};

// Remove item from cart
window.removeItem = function(index) {
    const item = cart[index];
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartCount();
    toast.info(`${item.name} removed from cart`);
};

// Calculate totals and update summary
function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (subtotal > 0 ? SHIPPING_COST : 0);
    const tax = (subtotal + shipping) * TAX_RATE;
    const total = subtotal + shipping + tax;

    subtotalElement.textContent = formatPrice(subtotal);
    shippingElement.textContent = shipping === 0 && subtotal > 0 ? 'FREE' : formatPrice(shipping);
    taxElement.textContent = formatPrice(tax);
    totalElement.textContent = formatPrice(total);

    // Update shipping message
    if (subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD) {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        toast.info(`Add ${formatPrice(remaining)} more for free shipping!`, 5000);
    }
}

// Save cart to localStorage
function saveCart() {
    storage.set('cart', cart);
}

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountBadge) {
        cartCountBadge.textContent = totalItems;
        cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Export cart data for checkout
export function getCartData() {
    return {
        items: cart,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        shipping: getShippingCost(),
        tax: getTax(),
        total: getTotal()
    };
}

function getShippingCost() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (subtotal > 0 ? SHIPPING_COST : 0);
}

function getTax() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = getShippingCost();
    return (subtotal + shipping) * TAX_RATE;
}

function getTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = getShippingCost();
    const tax = getTax();
    return subtotal + shipping + tax;
}

