// Supabase Configuration
// Replace these with your actual Supabase project credentials
// Get these from: https://app.supabase.com/project/_/settings/api

export const SUPABASE_CONFIG = {
    url: 'example', // e.g., 'https://xxxxxxxxxxxxx.supabase.co'
    anonKey: '' // Your project's anon/public/api key
};

// Stripe Configuration (for payment processing)
// Get this from: https://dashboard.stripe.com/apikeys
export const STRIPE_CONFIG = {
    publishableKey: 'YOUR_STRIPE_PUBLISHABLE_KEY' // e.g., 'pk_test_...'
};

// Application Configuration
export const APP_CONFIG = {
    maxGiftMessageLength: 200,
    currency: 'USD',
    currencySymbol: '$',
    itemsPerPage: 12,
    defaultCategory: 'all'
};

