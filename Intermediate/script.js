// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        name: "Cozy Winter Blanket",
        description: "Ultra-soft fleece blanket perfect for cold winter nights",
        price: 34.99,
        category: "25-50",
        image: "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=500&h=500&fit=crop"
    },
    {
        id: 2,
        name: "Gourmet Hot Cocoa Set",
        description: "Premium hot chocolate mix with festive marshmallows",
        price: 19.99,
        category: "under-25",
        image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=500&h=500&fit=crop"
    },
    {
        id: 3,
        name: "Scented Candle Collection",
        description: "Set of 3 holiday-scented candles in decorative jars",
        price: 29.99,
        category: "25-50",
        image: "https://images.unsplash.com/photo-1602874801006-e24aa9266e8e?w=500&h=500&fit=crop"
    },
    {
        id: 4,
        name: "Wireless Bluetooth Speaker",
        description: "Portable speaker with premium sound quality",
        price: 59.99,
        category: "over-50",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop"
    },
    {
        id: 5,
        name: "Artisan Coffee Gift Box",
        description: "Selection of premium roasted coffee beans",
        price: 24.99,
        category: "under-25",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop"
    },
    {
        id: 6,
        name: "Luxury Spa Gift Set",
        description: "Complete spa experience with bath bombs and lotions",
        price: 44.99,
        category: "25-50",
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop"
    },
    {
        id: 7,
        name: "Smart Watch Fitness Tracker",
        description: "Track your health and stay connected on the go",
        price: 79.99,
        category: "over-50",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&h=500&fit=crop"
    },
    {
        id: 8,
        name: "Handcrafted Jewelry Box",
        description: "Elegant wooden jewelry box with velvet interior",
        price: 39.99,
        category: "25-50",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop"
    }
];

// ===== STATE MANAGEMENT =====
let selectedProduct = null;
let orderData = {};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    setupEventListeners();
});

// ===== RENDER PRODUCTS =====
function renderProducts(filter) {
    const productGrid = document.getElementById('product-grid');
    productGrid.innerHTML = '';

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="btn btn-primary" onclick="selectGift(${product.id})">
                🎁 Select Gift
            </button>
        </div>
    `;
    return card;
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            renderProducts(filter);
        });
    });

    // Gift details form
    const giftDetailsForm = document.getElementById('gift-details-form');
    giftDetailsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleDetailsSubmit();
    });

    // Character counter for message
    const giftMessage = document.getElementById('gift-message');
    const charCount = document.querySelector('.char-count');
    giftMessage.addEventListener('input', () => {
        const count = giftMessage.value.length;
        charCount.textContent = `${count}/200`;
    });
}

// ===== GIFT SELECTION =====
function selectGift(productId) {
    selectedProduct = products.find(p => p.id === productId);
    if (selectedProduct) {
        displaySelectedGift();
        goToStep('details-section');
    }
}

function displaySelectedGift() {
    const preview = document.getElementById('selected-gift-preview');
    preview.innerHTML = `
        <img src="${selectedProduct.image}" alt="${selectedProduct.name}" class="preview-image">
        <div class="preview-info">
            <h3>${selectedProduct.name}</h3>
            <p class="price">$${selectedProduct.price.toFixed(2)}</p>
        </div>
    `;
}

// ===== FORM HANDLING =====
function handleDetailsSubmit() {
    const form = document.getElementById('gift-details-form');
    const formData = new FormData(form);
    
    orderData = {
        product: selectedProduct,
        giftMessage: formData.get('giftMessage') || '',
        senderName: formData.get('senderName'),
        recipientName: formData.get('recipientName'),
        address: {
            line1: formData.get('addressLine1'),
            line2: formData.get('addressLine2') || '',
            city: formData.get('city'),
            state: formData.get('state'),
            zip: formData.get('zip')
        }
    };

    displayOrderSummary();
    goToStep('summary-section');
}

// ===== ORDER SUMMARY =====
function displayOrderSummary() {
    // Display gift
    const summaryGift = document.getElementById('summary-gift');
    summaryGift.innerHTML = `
        <img src="${orderData.product.image}" alt="${orderData.product.name}">
        <div class="summary-gift-info">
            <h4>${orderData.product.name}</h4>
            <p class="price">$${orderData.product.price.toFixed(2)}</p>
        </div>
    `;

    // Display message
    const summaryMessage = document.getElementById('summary-message');
    if (orderData.giftMessage.trim()) {
        summaryMessage.className = 'summary-message';
        summaryMessage.textContent = `"${orderData.giftMessage}"`;
    } else {
        summaryMessage.className = 'summary-message empty';
        summaryMessage.textContent = 'No message included';
    }

    // Display sender
    const summarySender = document.getElementById('summary-sender');
    summarySender.textContent = orderData.senderName;

    // Display address
    const summaryAddress = document.getElementById('summary-address');
    summaryAddress.innerHTML = `
        <p><strong>${orderData.recipientName}</strong></p>
        <p>${orderData.address.line1}</p>
        ${orderData.address.line2 ? `<p>${orderData.address.line2}</p>` : ''}
        <p>${orderData.address.city}, ${orderData.address.state} ${orderData.address.zip}</p>
    `;

    // Display totals
    const subtotal = orderData.product.price;
    document.getElementById('summary-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('summary-total').textContent = `$${subtotal.toFixed(2)}`;
}

// ===== ORDER SUBMISSION =====
function submitOrder() {
    // Generate random order number
    const orderNumber = '#' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('order-number').textContent = orderNumber;

    // Show confirmation
    goToStep('confirmation-section');

    // In a real application, you would send this data to a server
    console.log('Order submitted:', orderData);
}

// ===== NAVIGATION =====
function goToStep(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId);
    targetSection.classList.add('active');
    
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetAndGoHome() {
    // Reset form
    document.getElementById('gift-details-form').reset();
    document.getElementById('gift-message').value = '';
    document.querySelector('.char-count').textContent = '0/200';
    
    // Reset data
    selectedProduct = null;
    orderData = {};
    
    // Reset filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
    
    // Render all products
    renderProducts('all');
    
    // Go to first step
    goToStep('product-section');
}

