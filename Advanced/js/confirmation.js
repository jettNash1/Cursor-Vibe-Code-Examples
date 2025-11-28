import { ordersAPI } from './supabase.js';
import { formatPrice, formatDate, toast, copyToClipboard, sanitizeHTML } from './utils.js';

// Get tracking code from URL
const urlParams = new URLSearchParams(window.location.search);
const trackingCode = urlParams.get('tracking');

// DOM Elements
let trackingCodeElement;
let copyTrackingBtn;
let orderDetailsContainer;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    initializeElements();
    setupEventListeners();
    
    if (trackingCode) {
        await loadOrderDetails(trackingCode);
    } else {
        showError('No tracking code provided');
    }
});

function initializeElements() {
    trackingCodeElement = document.getElementById('tracking-code');
    copyTrackingBtn = document.getElementById('copy-tracking');
    orderDetailsContainer = document.getElementById('order-details');
}

function setupEventListeners() {
    copyTrackingBtn.addEventListener('click', handleCopyTracking);
}

// Load order details
async function loadOrderDetails(code) {
    try {
        trackingCodeElement.textContent = code;
        
        const order = await ordersAPI.getByTrackingCode(code);
        
        if (order) {
            renderOrderDetails(order);
        } else {
            showError('Order not found');
        }
    } catch (error) {
        console.error('Error loading order:', error);
        showError('Failed to load order details');
    }
}

// Render order details
function renderOrderDetails(order) {
    const orderItems = order.order_items || [];
    const giftMessage = order.gift_messages;
    
    orderDetailsContainer.innerHTML = `
        <h2 class="details-title">Order Details</h2>
        
        <div class="detail-row">
            <span class="detail-label">Order Date:</span>
            <span class="detail-value">${formatDate(order.created_at)}</span>
        </div>
        
        <div class="detail-row">
            <span class="detail-label">Status:</span>
            <span class="detail-value">
                <span class="status-badge status-${order.status}">${formatStatus(order.status)}</span>
            </span>
        </div>
        
        <div class="detail-row">
            <span class="detail-label">Recipient:</span>
            <span class="detail-value">${sanitizeHTML(order.recipient_name)}</span>
        </div>
        
        <div class="detail-row">
            <span class="detail-label">Delivery Address:</span>
            <span class="detail-value">
                ${sanitizeHTML(order.recipient_address)}<br>
                ${sanitizeHTML(order.recipient_city)}, ${sanitizeHTML(order.recipient_state)} ${sanitizeHTML(order.recipient_zip)}
            </span>
        </div>
        
        <div class="detail-row">
            <span class="detail-label">From:</span>
            <span class="detail-value">${sanitizeHTML(order.sender_alias || 'Anonymous')}</span>
        </div>
        
        ${giftMessage && giftMessage.message ? `
            <div class="detail-row detail-message">
                <span class="detail-label">Gift Message:</span>
                <div class="message-card">
                    <p class="message-text">"${sanitizeHTML(giftMessage.message)}"</p>
                    <p class="message-from">— ${sanitizeHTML(order.sender_alias || 'Anonymous')}</p>
                </div>
            </div>
        ` : ''}
        
        <div class="detail-divider"></div>
        
        <h3 class="items-title">Items (${orderItems.length})</h3>
        <div class="order-items-list">
            ${orderItems.map(item => `
                <div class="order-item">
                    <div class="order-item-image">
                        <img src="${item.products.image_url}" alt="${sanitizeHTML(item.products.name)}">
                    </div>
                    <div class="order-item-info">
                        <h4>${sanitizeHTML(item.products.name)}</h4>
                        <p>Quantity: ${item.quantity}</p>
                    </div>
                    <div class="order-item-price">
                        ${formatPrice(item.price_at_purchase * item.quantity)}
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="detail-divider"></div>
        
        <div class="detail-row detail-total">
            <span class="detail-label">Total Amount:</span>
            <span class="detail-value">${formatPrice(order.total_amount)}</span>
        </div>
    `;
}

// Format order status
function formatStatus(status) {
    const statusMap = {
        'pending': 'Pending',
        'processing': 'Processing',
        'shipped': 'Shipped',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
}

// Handle copy tracking code
async function handleCopyTracking() {
    const success = await copyToClipboard(trackingCode);
    
    if (success) {
        toast.success('Tracking code copied to clipboard!');
        copyTrackingBtn.textContent = '✓';
        setTimeout(() => {
            copyTrackingBtn.textContent = '📋';
        }, 2000);
    } else {
        toast.error('Failed to copy tracking code');
    }
}

// Show error state
function showError(message) {
    orderDetailsContainer.innerHTML = `
        <div class="error-state">
            <span class="error-icon">⚠️</span>
            <h3>Oops!</h3>
            <p>${message}</p>
            <a href="index.html" class="btn btn-primary">Return to Shop</a>
        </div>
    `;
    
    if (!trackingCode) {
        trackingCodeElement.textContent = 'N/A';
    }
}

// Social sharing functions
window.shareOnTwitter = function() {
    const text = "I just sent an anonymous gift through Secret Santa Shop! Spread some holiday cheer 🎄🎁";
    const url = window.location.origin;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
};

window.shareOnFacebook = function() {
    const url = window.location.origin;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
};

window.shareViaEmail = function() {
    const subject = "Check out Secret Santa Shop!";
    const body = "I just sent an anonymous Christmas gift through Secret Santa Shop! You should try it too: " + window.location.origin;
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

