import { ordersAPI, giftMessagesAPI } from './supabase.js';
import { formatPrice, toast, loading, storage, validation, generateAnonymousName, sanitizeHTML } from './utils.js';
import { STRIPE_CONFIG, APP_CONFIG } from './config.js';

// State
let cart = storage.get('cart', []);
let stripe = null;
let elements = null;
let paymentElement = null;
let currentSenderAlias = 'Anonymous';

// Constants
const SHIPPING_COST = 9.99;
const FREE_SHIPPING_THRESHOLD = 50;
const TAX_RATE = 0.08;

// DOM Elements
let checkoutForm;
let senderTypeSelect;
let customAliasGroup;
let senderAliasInput;
let randomAliasDisplay;
let randomNameElement;
let regenerateNameBtn;
let giftMessageTextarea;
let charCountElement;
let previewMessage;
let previewSender;
let submitBtn;
let btnText;
let btnSpinner;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    // Check if cart is empty
    if (!cart || cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    initializeElements();
    setupEventListeners();
    renderOrderSummary();
    updateCartCount();
    await initializePayment();
});

function initializeElements() {
    checkoutForm = document.getElementById('checkout-form');
    senderTypeSelect = document.getElementById('sender-type');
    customAliasGroup = document.getElementById('custom-alias-group');
    senderAliasInput = document.getElementById('sender-alias');
    randomAliasDisplay = document.getElementById('random-alias-display');
    randomNameElement = document.getElementById('random-name');
    regenerateNameBtn = document.getElementById('regenerate-name');
    giftMessageTextarea = document.getElementById('gift-message');
    charCountElement = document.getElementById('char-count');
    previewMessage = document.getElementById('preview-message');
    previewSender = document.getElementById('preview-sender');
    submitBtn = document.getElementById('submit-btn');
    btnText = document.getElementById('btn-text');
    btnSpinner = document.getElementById('btn-spinner');
}

function setupEventListeners() {
    // Sender type changes
    senderTypeSelect.addEventListener('change', handleSenderTypeChange);
    
    // Custom alias input
    senderAliasInput.addEventListener('input', updatePreview);
    
    // Regenerate random name
    regenerateNameBtn.addEventListener('click', generateRandomName);
    
    // Gift message
    giftMessageTextarea.addEventListener('input', handleMessageInput);
    
    // Form submission
    checkoutForm.addEventListener('submit', handleFormSubmit);

    // Initialize first random name if needed
    generateRandomName();
}

// Handle sender type change
function handleSenderTypeChange() {
    const senderType = senderTypeSelect.value;
    
    customAliasGroup.style.display = 'none';
    randomAliasDisplay.style.display = 'none';
    
    switch(senderType) {
        case 'anonymous':
            currentSenderAlias = 'Anonymous';
            break;
        case 'custom':
            customAliasGroup.style.display = 'block';
            currentSenderAlias = senderAliasInput.value.trim() || 'Anonymous';
            break;
        case 'random':
            randomAliasDisplay.style.display = 'block';
            currentSenderAlias = randomNameElement.textContent;
            break;
    }
    
    updatePreview();
}

// Generate random anonymous name
function generateRandomName() {
    const randomName = generateAnonymousName();
    randomNameElement.textContent = randomName;
    
    if (senderTypeSelect.value === 'random') {
        currentSenderAlias = randomName;
        updatePreview();
    }
}

// Handle gift message input
function handleMessageInput() {
    const message = giftMessageTextarea.value;
    const length = message.length;
    
    // Update character count
    charCountElement.textContent = length;
    
    // Validate length
    const validation = giftMessagesAPI.validateMessage(message);
    if (!validation.valid) {
        charCountElement.parentElement.classList.add('error');
        toast.warning(validation.error);
    } else {
        charCountElement.parentElement.classList.remove('error');
    }
    
    updatePreview();
}

// Update message preview
function updatePreview() {
    const message = giftMessageTextarea.value.trim();
    const senderType = senderTypeSelect.value;
    
    // Update sender name
    let senderName = 'Anonymous';
    if (senderType === 'custom') {
        senderName = senderAliasInput.value.trim() || 'Anonymous';
    } else if (senderType === 'random') {
        senderName = randomNameElement.textContent;
    }
    
    currentSenderAlias = senderName;
    previewSender.textContent = senderName;
    
    // Update message
    if (message) {
        previewMessage.textContent = message;
        previewMessage.style.fontStyle = 'normal';
    } else {
        previewMessage.textContent = 'Your message will appear here...';
        previewMessage.style.fontStyle = 'italic';
    }
}

// Render order summary
function renderOrderSummary() {
    const summaryItems = document.getElementById('summary-items');
    
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-image">
                <img src="${item.image_url}" alt="${sanitizeHTML(item.name)}">
                <span class="summary-item-qty">${item.quantity}</span>
            </div>
            <div class="summary-item-details">
                <p class="summary-item-name">${sanitizeHTML(item.name)}</p>
                <p class="summary-item-price">${formatPrice(item.price * item.quantity)}</p>
            </div>
        </div>
    `).join('');
    
    // Update totals
    const subtotal = calculateSubtotal();
    const shipping = calculateShipping(subtotal);
    const tax = calculateTax(subtotal, shipping);
    const total = subtotal + shipping + tax;
    
    document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('summary-shipping').textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
    document.getElementById('summary-tax').textContent = formatPrice(tax);
    document.getElementById('summary-total').textContent = formatPrice(total);
}

function calculateSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function calculateShipping(subtotal) {
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}

function calculateTax(subtotal, shipping) {
    return (subtotal + shipping) * TAX_RATE;
}

// Initialize Stripe payment
async function initializePayment() {
    try {
        // Check if Stripe key is configured
        if (!STRIPE_CONFIG.publishableKey || STRIPE_CONFIG.publishableKey === 'YOUR_STRIPE_PUBLISHABLE_KEY') {
            // Show demo payment form
            showDemoPaymentForm();
            return;
        }
        
        // Initialize Stripe
        stripe = Stripe(STRIPE_CONFIG.publishableKey);
        
        // Create payment element
        const appearance = {
            theme: 'stripe',
            variables: {
                colorPrimary: '#c41e3a',
                colorBackground: '#ffffff',
                colorText: '#2d3748',
                colorDanger: '#df1b41',
                fontFamily: 'Poppins, system-ui, sans-serif',
                spacingUnit: '4px',
                borderRadius: '8px'
            }
        };
        
        elements = stripe.elements({ appearance });
        paymentElement = elements.create('payment');
        paymentElement.mount('#payment-element');
        
    } catch (error) {
        console.error('Error initializing payment:', error);
        showDemoPaymentForm();
    }
}

// Show demo payment form (when Stripe is not configured)
function showDemoPaymentForm() {
    const paymentContainer = document.getElementById('payment-element');
    paymentContainer.innerHTML = `
        <div class="demo-payment-form">
            <div class="demo-notice">
                <p><strong>⚠️ Demo Mode</strong></p>
                <p>This is a demonstration. No actual payment will be processed.</p>
                <p>To enable real payments, add your Stripe publishable key to <code>js/config.js</code></p>
            </div>
            <div class="form-group">
                <label class="form-label">Card Number</label>
                <input type="text" class="form-input" value="4242 4242 4242 4242" disabled>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label class="form-label">Expiry</label>
                    <input type="text" class="form-input" value="12/25" disabled>
                </div>
                <div class="form-group">
                    <label class="form-label">CVC</label>
                    <input type="text" class="form-input" value="123" disabled>
                </div>
            </div>
        </div>
    `;
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Disable submit button
    setSubmitButtonState(true);
    
    try {
        loading.show('Processing your order...');
        
        // Collect form data
        const formData = collectFormData();
        
        // Process payment (demo or real)
        const paymentSuccess = await processPayment();
        
        if (!paymentSuccess) {
            throw new Error('Payment processing failed');
        }
        
        // Create order in Supabase
        const orderItems = cart.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
        }));
        
        const result = await ordersAPI.create(formData, orderItems);
        
        // Clear cart
        storage.remove('cart');
        cart = [];
        
        // Redirect to confirmation page
        window.location.href = `confirmation.html?tracking=${result.trackingCode}`;
        
    } catch (error) {
        loading.hide();
        setSubmitButtonState(false);
        toast.error('Order failed: ' + error.message);
        console.error('Checkout error:', error);
    }
}

// Validate form
function validateForm() {
    const recipientName = document.getElementById('recipient-name').value.trim();
    const recipientEmail = document.getElementById('recipient-email').value.trim();
    const recipientAddress = document.getElementById('recipient-address').value.trim();
    const recipientCity = document.getElementById('recipient-city').value.trim();
    const recipientState = document.getElementById('recipient-state').value.trim();
    const recipientZip = document.getElementById('recipient-zip').value.trim();
    
    // Validate required fields
    if (validation.isEmpty(recipientName)) {
        toast.error('Please enter recipient name');
        return false;
    }
    
    if (validation.isEmpty(recipientAddress)) {
        toast.error('Please enter recipient address');
        return false;
    }
    
    if (validation.isEmpty(recipientCity)) {
        toast.error('Please enter recipient city');
        return false;
    }
    
    if (validation.isEmpty(recipientState)) {
        toast.error('Please enter recipient state');
        return false;
    }
    
    if (!validation.isZipCode(recipientZip)) {
        toast.error('Please enter a valid ZIP code');
        return false;
    }
    
    // Validate email if provided
    if (recipientEmail && !validation.isEmail(recipientEmail)) {
        toast.error('Please enter a valid email address');
        return false;
    }
    
    // Validate gift message length
    const giftMessage = giftMessageTextarea.value.trim();
    if (giftMessage) {
        const messageValidation = giftMessagesAPI.validateMessage(giftMessage);
        if (!messageValidation.valid) {
            toast.error(messageValidation.error);
            return false;
        }
    }
    
    return true;
}

// Collect form data
function collectFormData() {
    const subtotal = calculateSubtotal();
    const shipping = calculateShipping(subtotal);
    const tax = calculateTax(subtotal, shipping);
    const total = subtotal + shipping + tax;
    
    return {
        recipientName: document.getElementById('recipient-name').value.trim(),
        recipientEmail: document.getElementById('recipient-email').value.trim() || null,
        recipientAddress: document.getElementById('recipient-address').value.trim(),
        recipientCity: document.getElementById('recipient-city').value.trim(),
        recipientState: document.getElementById('recipient-state').value.trim().toUpperCase(),
        recipientZip: document.getElementById('recipient-zip').value.trim(),
        recipientCountry: 'USA',
        giftMessage: giftMessageTextarea.value.trim() || null,
        senderAlias: currentSenderAlias,
        totalAmount: total
    };
}

// Process payment
async function processPayment() {
    // In demo mode, just simulate success
    if (!stripe || !elements) {
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate processing
        return true;
    }
    
    try {
        // Submit payment to Stripe
        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: window.location.origin + '/confirmation.html',
            },
            redirect: 'if_required'
        });
        
        if (error) {
            throw error;
        }
        
        return true;
    } catch (error) {
        console.error('Payment error:', error);
        return false;
    }
}

// Set submit button state
function setSubmitButtonState(loading) {
    submitBtn.disabled = loading;
    btnText.style.display = loading ? 'none' : 'inline';
    btnSpinner.style.display = loading ? 'inline-block' : 'none';
}

// Update cart count
function updateCartCount() {
    const cartCountBadge = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountBadge) {
        cartCountBadge.textContent = totalItems;
        cartCountBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

