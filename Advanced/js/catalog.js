import { productsAPI } from './supabase.js';
import { formatPrice, toast, loading, storage, debounce, sanitizeHTML } from './utils.js';
import { APP_CONFIG } from './config.js';

// State
let allProducts = [];
let filteredProducts = [];
let currentFilters = {
    category: 'all',
    minPrice: 0,
    maxPrice: 200,
    search: ''
};

// Cart state
let cart = storage.get('cart', []);

// DOM Elements
let productsGrid;
let productsCount;
let emptyState;
let searchInput;
let categoryFilter;
let minPriceInput;
let maxPriceInput;
let priceDisplay;
let clearFiltersBtn;
let cartCountBadge;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    initializeElements();
    setupEventListeners();
    updateCartCount();
    await loadProducts();
    
    // Subscribe to real-time stock updates
    subscribeToStockUpdates();
});

function initializeElements() {
    productsGrid = document.getElementById('products-grid');
    productsCount = document.getElementById('products-count');
    emptyState = document.getElementById('empty-state');
    searchInput = document.getElementById('search-input');
    categoryFilter = document.getElementById('category-filter');
    minPriceInput = document.getElementById('min-price');
    maxPriceInput = document.getElementById('max-price');
    priceDisplay = document.getElementById('price-display');
    clearFiltersBtn = document.getElementById('clear-filters');
    cartCountBadge = document.getElementById('cart-count');
}

function setupEventListeners() {
    // Search with debounce
    searchInput.addEventListener('input', debounce((e) => {
        currentFilters.search = e.target.value.trim();
        applyFilters();
    }, 300));

    // Category filter
    categoryFilter.addEventListener('change', (e) => {
        currentFilters.category = e.target.value;
        applyFilters();
    });

    // Price filters
    minPriceInput.addEventListener('change', (e) => {
        currentFilters.minPrice = parseFloat(e.target.value) || 0;
        updatePriceDisplay();
        applyFilters();
    });

    maxPriceInput.addEventListener('change', (e) => {
        currentFilters.maxPrice = parseFloat(e.target.value) || Infinity;
        updatePriceDisplay();
        applyFilters();
    });

    // Clear filters
    clearFiltersBtn.addEventListener('click', clearAllFilters);
}

// Load products from Supabase
async function loadProducts() {
    try {
        loading.show('Loading festive gifts...');
        
        allProducts = await productsAPI.getAll();
        filteredProducts = [...allProducts];
        
        renderProducts();
        updateProductsCount();
        
        loading.hide();
    } catch (error) {
        loading.hide();
        toast.error('Failed to load products: ' + error.message);
        console.error('Error loading products:', error);
    }
}

// Apply filters to products
function applyFilters() {
    filteredProducts = allProducts.filter(product => {
        // Category filter
        if (currentFilters.category !== 'all' && product.category !== currentFilters.category) {
            return false;
        }

        // Price range filter
        if (product.price < currentFilters.minPrice || product.price > currentFilters.maxPrice) {
            return false;
        }

        // Search filter
        if (currentFilters.search) {
            const searchLower = currentFilters.search.toLowerCase();
            const nameMatch = product.name.toLowerCase().includes(searchLower);
            const descMatch = product.description.toLowerCase().includes(searchLower);
            if (!nameMatch && !descMatch) {
                return false;
            }
        }

        return true;
    });

    renderProducts();
    updateProductsCount();
}

// Render products to the grid
function renderProducts() {
    if (filteredProducts.length === 0) {
        productsGrid.style.display = 'none';
        emptyState.style.display = 'flex';
        return;
    }

    productsGrid.style.display = 'grid';
    emptyState.style.display = 'none';

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image-wrapper">
                <img src="${product.image_url}" alt="${sanitizeHTML(product.name)}" class="product-image" loading="lazy">
                ${product.stock_count < 10 ? `<span class="stock-badge low-stock">Only ${product.stock_count} left!</span>` : ''}
                ${product.stock_count === 0 ? '<span class="stock-badge out-of-stock">Out of Stock</span>' : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryIcon(product.category)} ${formatCategory(product.category)}</span>
                <h3 class="product-name">${sanitizeHTML(product.name)}</h3>
                <p class="product-description">${sanitizeHTML(product.description)}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)}</span>
                    <button 
                        class="btn btn-primary btn-add-to-cart" 
                        onclick="addToCart('${product.id}')"
                        ${product.stock_count === 0 ? 'disabled' : ''}
                    >
                        ${product.stock_count === 0 ? 'Out of Stock' : 'Add to Cart 🎁'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add product to cart
window.addToCart = async function(productId) {
    try {
        const product = allProducts.find(p => p.id === productId);
        
        if (!product) {
            toast.error('Product not found');
            return;
        }

        if (product.stock_count === 0) {
            toast.error('Sorry, this item is out of stock');
            return;
        }

        // Check if product already in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            // Check if we can add more
            if (existingItem.quantity >= product.stock_count) {
                toast.warning(`Cannot add more - only ${product.stock_count} available`);
                return;
            }
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image_url: product.image_url,
                quantity: 1,
                maxStock: product.stock_count
            });
        }

        // Save to localStorage
        storage.set('cart', cart);
        updateCartCount();
        
        toast.success(`${product.name} added to cart!`);
        
        // Add animation to cart icon
        const cartLink = document.querySelector('.cart-link');
        cartLink.classList.add('cart-bounce');
        setTimeout(() => cartLink.classList.remove('cart-bounce'), 500);
        
    } catch (error) {
        toast.error('Failed to add item to cart');
        console.error('Error adding to cart:', error);
    }
};

// Update cart count badge
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountBadge) {
        cartCountBadge.textContent = totalItems;
        cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Update products count display
function updateProductsCount() {
    const count = filteredProducts.length;
    productsCount.textContent = `${count} ${count === 1 ? 'gift' : 'gifts'} available`;
}

// Update price display
function updatePriceDisplay() {
    const min = currentFilters.minPrice;
    const max = currentFilters.maxPrice === Infinity ? '200+' : currentFilters.maxPrice;
    priceDisplay.textContent = `$${min} - $${max}`;
}

// Clear all filters
window.clearAllFilters = function() {
    currentFilters = {
        category: 'all',
        minPrice: 0,
        maxPrice: 200,
        search: ''
    };

    searchInput.value = '';
    categoryFilter.value = 'all';
    minPriceInput.value = '0';
    maxPriceInput.value = '200';
    updatePriceDisplay();
    
    applyFilters();
    toast.info('Filters cleared');
};

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        toys: '🧸',
        books: '📚',
        electronics: '🎧',
        clothing: '👕',
        home: '🏠',
        food: '🍫'
    };
    return icons[category] || '🎁';
}

// Format category name
function formatCategory(category) {
    return category.charAt(0).toUpperCase() + category.slice(1);
}

// Subscribe to real-time stock updates
function subscribeToStockUpdates() {
    productsAPI.subscribeToStockChanges((payload) => {
        const updatedProduct = payload.new;
        
        // Update in our local array
        const index = allProducts.findIndex(p => p.id === updatedProduct.id);
        if (index !== -1) {
            allProducts[index] = updatedProduct;
            applyFilters(); // Re-render with updated stock
            
            // Show notification if stock is low
            if (updatedProduct.stock_count > 0 && updatedProduct.stock_count < 5) {
                toast.warning(`${updatedProduct.name} - Only ${updatedProduct.stock_count} left!`, 5000);
            }
        }
    });
}

