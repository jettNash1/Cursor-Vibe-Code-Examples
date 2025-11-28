import { ordersAPI } from './supabase.js';
import { formatPrice, formatDate, toast, loading, storage, sanitizeHTML } from './utils.js';

// DOM Elements
let trackingForm;
let trackingInput;
let trackingResults;
let cartCountBadge;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    setupEventListeners();
    updateCartCount();
    
    // Check URL for tracking code
    const urlParams = new URLSearchParams(window.location.search);
    const trackingCode = urlParams.get('tracking');
    if (trackingCode) {
        trackingInput.value = trackingCode;
        trackOrder(trackingCode);
    }
});

function initializeElements() {
    trackingForm = document.getElementById('tracking-form');
    trackingInput = document.getElementById('tracking-input');
    trackingResults = document.getElementById('tracking-results');
    cartCountBadge = document.getElementById('cart-count');
}

function setupEventListeners() {
    trackingForm.addEventListener('submit', handleTrackingSubmit);
    
    // Auto-uppercase and format tracking input
    trackingInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
    });
}

// Handle tracking form submission
async function handleTrackingSubmit(e) {
    e.preventDefault();
    
    const trackingCode = trackingInput.value.trim();
    
    if (!trackingCode) {
        toast.error('Please enter a tracking code');
        return;
    }
    
    await trackOrder(trackingCode);
}

// Track order by code
async function trackOrder(trackingCode) {
    try {
        loading.show('Looking up your order...');
        
        const order = await ordersAPI.getByTrackingCode(trackingCode);
        
        loading.hide();
        
        if (order) {
            renderTrackingResults(order);
        } else {
            showNotFound();
        }
    } catch (error) {
        loading.hide();
        console.error('Error tracking order:', error);
        toast.error('Failed to track order: ' + error.message);
        showNotFound();
    }
}

// Render tracking results
function renderTrackingResults(order) {
    trackingResults.style.display = 'block';
    
    const orderItems = order.order_items || [];
    const giftMessage = order.gift_messages;
    
    // Calculate progress
    const statusProgress = getStatusProgress(order.status);
    
    trackingResults.innerHTML = `
        <!-- Order Status Header -->
        <div class="tracking-header">
            <div class="tracking-status-badge status-${order.status}">
                ${getStatusIcon(order.status)} ${formatStatus(order.status)}
            </div>
            <h2 class="tracking-title">Order #${sanitizeHTML(order.tracking_code)}</h2>
            <p class="tracking-date">Placed on ${formatDate(order.created_at)}</p>
        </div>

        <!-- Progress Tracker -->
        <div class="progress-tracker">
            <div class="progress-steps">
                <div class="progress-step ${statusProgress >= 1 ? 'completed' : ''} ${statusProgress === 1 ? 'current' : ''}">
                    <div class="step-icon">📝</div>
                    <div class="step-label">Order Placed</div>
                    <div class="step-date">${formatDate(order.created_at)}</div>
                </div>
                
                <div class="progress-line ${statusProgress >= 2 ? 'completed' : ''}"></div>
                
                <div class="progress-step ${statusProgress >= 2 ? 'completed' : ''} ${statusProgress === 2 ? 'current' : ''}">
                    <div class="step-icon">📦</div>
                    <div class="step-label">Processing</div>
                    <div class="step-date">${statusProgress >= 2 ? formatDate(order.updated_at) : 'Pending'}</div>
                </div>
                
                <div class="progress-line ${statusProgress >= 3 ? 'completed' : ''}"></div>
                
                <div class="progress-step ${statusProgress >= 3 ? 'completed' : ''} ${statusProgress === 3 ? 'current' : ''}">
                    <div class="step-icon">🚚</div>
                    <div class="step-label">Shipped</div>
                    <div class="step-date">${statusProgress >= 3 ? formatDate(order.updated_at) : 'Pending'}</div>
                </div>
                
                <div class="progress-line ${statusProgress >= 4 ? 'completed' : ''}"></div>
                
                <div class="progress-step ${statusProgress >= 4 ? 'completed' : ''} ${statusProgress === 4 ? 'current' : ''}">
                    <div class="step-icon">🎁</div>
                    <div class="step-label">Delivered</div>
                    <div class="step-date">${statusProgress >= 4 ? formatDate(order.updated_at) : 'Pending'}</div>
                </div>
            </div>
        </div>

        <!-- Order Details -->
        <div class="tracking-details">
            <div class="tracking-details-grid">
                <!-- Delivery Info -->
                <div class="detail-card">
                    <h3 class="detail-card-title">📬 Delivery Information</h3>
                    <div class="detail-content">
                        <p><strong>Recipient:</strong> ${sanitizeHTML(order.recipient_name)}</p>
                        <p><strong>Address:</strong></p>
                        <p class="address">
                            ${sanitizeHTML(order.recipient_address)}<br>
                            ${sanitizeHTML(order.recipient_city)}, ${sanitizeHTML(order.recipient_state)} ${sanitizeHTML(order.recipient_zip)}
                        </p>
                        ${order.recipient_email ? `<p><strong>Email:</strong> ${sanitizeHTML(order.recipient_email)}</p>` : ''}
                    </div>
                </div>

                <!-- Sender Info -->
                <div class="detail-card">
                    <h3 class="detail-card-title">🎭 Sender Information</h3>
                    <div class="detail-content">
                        <p><strong>From:</strong> ${sanitizeHTML(order.sender_alias || 'Anonymous')}</p>
                        ${giftMessage && giftMessage.message ? `
                            <div class="gift-message-display">
                                <p><strong>Message:</strong></p>
                                <div class="message-box">
                                    <p class="message-text">"${sanitizeHTML(giftMessage.message)}"</p>
                                    <p class="message-signature">— ${sanitizeHTML(order.sender_alias || 'Anonymous')}</p>
                                </div>
                            </div>
                        ` : '<p class="no-message">No message included</p>'}
                    </div>
                </div>
            </div>

            <!-- Order Items -->
            <div class="detail-card detail-card-full">
                <h3 class="detail-card-title">🎁 Order Items (${orderItems.length})</h3>
                <div class="tracking-items">
                    ${orderItems.map(item => `
                        <div class="tracking-item">
                            <div class="tracking-item-image">
                                <img src="${item.products.image_url}" alt="${sanitizeHTML(item.products.name)}">
                            </div>
                            <div class="tracking-item-info">
                                <h4 class="tracking-item-name">${sanitizeHTML(item.products.name)}</h4>
                                <p class="tracking-item-meta">Quantity: ${item.quantity} × ${formatPrice(item.price_at_purchase)}</p>
                            </div>
                            <div class="tracking-item-total">
                                ${formatPrice(item.price_at_purchase * item.quantity)}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="tracking-total">
                    <span>Total Amount:</span>
                    <span class="total-amount">${formatPrice(order.total_amount)}</span>
                </div>
            </div>
        </div>

        <!-- Actions -->
        <div class="tracking-actions">
            ${order.status === 'delivered' ? `
                <div class="delivered-message">
                    <span class="delivered-icon">✨</span>
                    <h3>Gift Delivered Successfully!</h3>
                    <p>We hope this gift brought joy and holiday cheer! 🎄</p>
                </div>
            ` : ''}
            
            <div class="action-buttons">
                <a href="index.html" class="btn btn-primary">Send Another Gift 🎁</a>
                <button onclick="window.print()" class="btn btn-secondary">Print Details 🖨️</button>
            </div>
        </div>
    `;
    
    // Scroll to results
    trackingResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Show not found state
function showNotFound() {
    trackingResults.style.display = 'block';
    trackingResults.innerHTML = `
        <div class="tracking-not-found">
            <span class="not-found-icon">🔍</span>
            <h2>Order Not Found</h2>
            <p>We couldn't find an order with that tracking code.</p>
            <ul class="not-found-tips">
                <li>Double-check your tracking code for typos</li>
                <li>Make sure you're using the correct format (e.g., XMAS-ABC12345)</li>
                <li>Check your confirmation email for the correct code</li>
            </ul>
            <button onclick="location.reload()" class="btn btn-primary">Try Again</button>
        </div>
    `;
    trackingResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Get status progress (1-4)
function getStatusProgress(status) {
    const progressMap = {
        'pending': 1,
        'processing': 2,
        'shipped': 3,
        'delivered': 4,
        'cancelled': 0
    };
    return progressMap[status] || 0;
}

// Get status icon
function getStatusIcon(status) {
    const iconMap = {
        'pending': '⏳',
        'processing': '📦',
        'shipped': '🚚',
        'delivered': '✅',
        'cancelled': '❌'
    };
    return iconMap[status] || '📋';
}

// Format status
function formatStatus(status) {
    const statusMap = {
        'pending': 'Order Pending',
        'processing': 'Processing Order',
        'shipped': 'Shipped',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
}

// Update cart count
function updateCartCount() {
    const cart = storage.get('cart', []);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountBadge) {
        cartCountBadge.textContent = totalItems;
        cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

