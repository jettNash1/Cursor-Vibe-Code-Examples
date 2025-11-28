// ============================================
// Character Counter for Message Textarea
// ============================================
const messageTextarea = document.getElementById('message');
const charCountSpan = document.getElementById('charCount');

if (messageTextarea && charCountSpan) {
    messageTextarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        const maxLength = 500;
        
        charCountSpan.textContent = currentLength;
        
        // Prevent exceeding max length
        if (currentLength >= maxLength) {
            this.value = this.value.substring(0, maxLength);
            charCountSpan.textContent = maxLength;
        }
        
        // Change color when approaching limit
        if (currentLength > 450) {
            charCountSpan.style.color = '#c41e3a';
        } else {
            charCountSpan.style.color = '#666';
        }
    });
}

// ============================================
// Show/Hide Sender Name Field
// ============================================
const signMessageCheckbox = document.getElementById('signMessage');
const senderNameGroup = document.getElementById('senderNameGroup');

if (signMessageCheckbox && senderNameGroup) {
    signMessageCheckbox.addEventListener('change', function() {
        if (this.checked) {
            senderNameGroup.style.display = 'block';
            senderNameGroup.style.animation = 'fadeIn 0.3s ease-in';
        } else {
            senderNameGroup.style.display = 'none';
        }
    });
}

// ============================================
// Form Submission Handler
// ============================================
const giftForm = document.getElementById('giftForm');

if (giftForm) {
    giftForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            recipientName: document.getElementById('recipientName').value,
            recipientEmail: document.getElementById('recipientEmail').value,
            recipientPhone: document.getElementById('recipientPhone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zip: document.getElementById('zip').value,
            giftType: document.getElementById('giftType').value,
            giftDescription: document.getElementById('giftDescription').value,
            budget: document.getElementById('budget').value,
            deliveryDate: document.getElementById('deliveryDate').value,
            message: document.getElementById('message').value,
            signMessage: document.getElementById('signMessage').checked,
            senderName: document.getElementById('senderName').value,
            yourEmail: document.getElementById('yourEmail').value,
            yourPhone: document.getElementById('yourPhone').value,
            updates: document.getElementById('updates').checked
        };
        
        // Validate required fields
        if (!formData.recipientName || !formData.address || !formData.city || 
            !formData.state || !formData.zip || !formData.giftType || 
            !formData.budget || !formData.deliveryDate || !formData.yourEmail) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        
        // Store data in sessionStorage to display on confirmation page
        sessionStorage.setItem('giftOrderData', JSON.stringify(formData));
        
        // Show loading state
        const submitButton = giftForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Processing...';
        submitButton.disabled = true;
        
        // Simulate API call with timeout
        setTimeout(() => {
            // Redirect to confirmation page
            window.location.href = 'confirmation.html';
        }, 1500);
    });
}

// ============================================
// Populate Confirmation Page
// ============================================
if (window.location.pathname.includes('confirmation.html')) {
    const orderData = sessionStorage.getItem('giftOrderData');
    
    if (orderData) {
        const data = JSON.parse(orderData);
        
        // Generate random order number
        const orderNumber = 'SS-2025-' + Math.floor(Math.random() * 900000 + 100000);
        document.getElementById('orderNumber').textContent = orderNumber;
        
        // Populate order details
        document.getElementById('recipientNameDisplay').textContent = data.recipientName;
        
        // Format gift type display
        const giftTypeFormatted = data.giftType.charAt(0).toUpperCase() + data.giftType.slice(1);
        document.getElementById('giftTypeDisplay').textContent = giftTypeFormatted;
        
        // Format delivery date
        const deliveryDate = new Date(data.deliveryDate);
        const formattedDate = deliveryDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        document.getElementById('deliveryDateDisplay').textContent = formattedDate;
        
        // Display email
        document.getElementById('emailDisplay').textContent = data.yourEmail;
        
        // Clear session storage after displaying
        sessionStorage.removeItem('giftOrderData');
    } else {
        // If no order data, redirect to home
        document.querySelector('.confirmation-container').innerHTML = `
            <div class="success-icon">
                <div class="checkmark">?</div>
            </div>
            <h1>No Order Found</h1>
            <p class="confirmation-message">It looks like you haven't placed an order yet.</p>
            <div class="actions">
                <a href="index.html" class="btn-primary">Go Home</a>
                <a href="send-gift.html" class="btn-secondary">Send a Gift</a>
            </div>
        `;
    }
}

// ============================================
// Set Minimum Date for Delivery Date Picker
// ============================================
const deliveryDateInput = document.getElementById('deliveryDate');
if (deliveryDateInput) {
    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];
    deliveryDateInput.setAttribute('min', minDate);
    
    // Set maximum date to 60 days from now
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 60);
    const maxDateString = maxDate.toISOString().split('T')[0];
    deliveryDateInput.setAttribute('max', maxDateString);
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for hash links that aren't just "#"
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ============================================
// Add fade-in animation keyframes dynamically
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

