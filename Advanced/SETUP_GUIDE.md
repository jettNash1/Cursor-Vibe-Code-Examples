# 🎄 Secret Santa Shop - Complete Setup Guide

Welcome to the Secret Santa Shop! This guide will walk you through setting up your anonymous Christmas gift-sending platform.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Quick Start](#quick-start)
3. [Detailed Setup](#detailed-setup)
4. [Database Configuration](#database-configuration)
5. [Testing the Application](#testing-the-application)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **A Supabase account** - [Sign up free](https://supabase.com)
- **A code editor** (VS Code, Cursor, etc.)
- **Basic knowledge** of HTML, CSS, and JavaScript

### Optional (for real payments):
- **Stripe account** - [Sign up](https://stripe.com)

---

## Quick Start

### 1. Install Dependencies

```bash
cd Advanced
npm install
```

### 2. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - **Name**: Secret Santa Shop
   - **Database Password**: Choose a strong password
   - **Region**: Select closest to your users
4. Wait for project to be created (~2 minutes)

### 3. Run Database Migrations

1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase/migrations.sql`
4. Paste into the SQL editor
5. Click **Run** (bottom right)
6. You should see "Success. No rows returned"

### 4. Add Sample Data (Optional but Recommended)

1. Still in **SQL Editor**, create another new query
2. Copy the entire contents of `supabase/seed.sql`
3. Paste and click **Run**
4. You should see "Success. 24 rows affected"

### 5. Configure Your Application

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy your **Project URL** and **anon/public key**
3. Open `js/config.js` in your code editor
4. Replace the placeholder values:

```javascript
export const SUPABASE_CONFIG = {
    url: 'https://your-project.supabase.co', // Replace this
    anonKey: 'eyJhbGc...' // Replace this
};
```

### 6. Run the Development Server

```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

---

## Detailed Setup

### Database Schema Overview

The platform uses 4 main tables:

#### **products**
- Stores all gift items
- Includes: name, description, price, image_url, category, stock_count

#### **gift_messages**
- Anonymous messages (max 200 chars)
- Links to sender_alias

#### **orders**
- Master order records
- Includes: tracking_code, recipient info, status, payment info

#### **order_items**
- Individual items in each order
- Links products to orders

### Real-time Features

The application uses Supabase real-time subscriptions for:

- **Live stock updates**: When someone purchases an item, stock automatically updates for all users
- **Order status changes**: Track order progression in real-time

### Payment Integration

#### Demo Mode (Default)

The app works out-of-the-box in demo mode:
- No actual payment processing
- Perfect for testing and development
- Orders are created normally

#### Stripe Integration (Production)

To enable real payments:

1. **Create Stripe Account**
   - Go to [stripe.com](https://stripe.com)
   - Complete verification

2. **Get API Keys**
   - Dashboard → Developers → API keys
   - Copy your **Publishable key** (starts with `pk_`)

3. **Update Config**
   ```javascript
   // js/config.js
   export const STRIPE_CONFIG = {
       publishableKey: 'pk_test_...' // Your actual key
   };
   ```

4. **Set Up Webhook Endpoint** (for production)
   - You'll need a backend endpoint to handle payment confirmations
   - Stripe provides excellent documentation

---

## Database Configuration

### Row Level Security (RLS)

The migrations already set up RLS policies:

- ✅ **Products**: Public read access
- ✅ **Orders**: Anyone can create and read (for tracking)
- ✅ **Order Items**: Public insert/read
- ✅ **Gift Messages**: Public insert/read

These policies allow anonymous users to place orders without authentication.

### Automatic Features

The database includes several automatic functions:

1. **generate_tracking_code()**
   - Creates unique codes like "XMAS-ABC12345"
   - Automatically called on order creation

2. **update_updated_at_column()**
   - Keeps timestamps current
   - Triggers on any update

3. **decrement_product_stock()**
   - Reduces inventory when order is placed
   - Prevents overselling

---

## Testing the Application

### Test Flow

1. **Browse Products**
   - Open homepage
   - Try different category filters
   - Search for items
   - Adjust price ranges

2. **Add to Cart**
   - Click "Add to Cart" on several items
   - Notice the cart badge updates
   - Go to cart page

3. **Manage Cart**
   - Change quantities
   - Remove items
   - See totals update

4. **Checkout Process**
   - Proceed to checkout
   - Try different sender types:
     - Anonymous
     - Custom alias
     - Random name
   - Write a gift message
   - Fill recipient details
   - Submit order

5. **Track Order**
   - Copy tracking code from confirmation
   - Go to tracking page
   - Enter code to see order details

### Test Cards (Demo Mode)

When in demo mode, the form shows:
- Card: 4242 4242 4242 4242
- Expiry: Any future date
- CVC: Any 3 digits

---

## Deployment

### Option 1: Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Configure:
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add environment variables in settings
7. Deploy!

### Option 2: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy!

### Option 3: Static Hosting

You can also open the HTML files directly in a browser:

1. Update `js/config.js` with your Supabase credentials
2. Open `index.html` in a web browser
3. All features work without a build step!

---

## Troubleshooting

### Issue: Products Not Loading

**Symptoms**: Empty product grid, "Loading..." never completes

**Solutions**:
1. Check browser console for errors (F12)
2. Verify Supabase URL and key in `js/config.js`
3. Ensure migrations ran successfully
4. Check if seed data was added
5. Verify RLS policies are enabled

### Issue: Cannot Create Orders

**Symptoms**: Error when submitting checkout form

**Solutions**:
1. Check if `generate_tracking_code()` function exists
2. Verify all order-related policies are enabled
3. Check browser console for specific error
4. Ensure recipient form is fully filled

### Issue: Stock Not Updating

**Symptoms**: Stock count stays the same after purchase

**Solutions**:
1. Verify the `decrement_product_stock()` trigger is created
2. Check the `order_items` table for entries
3. Manually test the trigger in SQL editor

### Issue: Real-time Not Working

**Symptoms**: Stock updates don't appear automatically

**Solutions**:
1. Ensure Realtime is enabled in Supabase dashboard
2. Check Settings → API → Realtime settings
3. Verify subscription code in `js/catalog.js`
4. Check browser console for websocket errors

### Issue: Images Not Loading

**Symptoms**: Product images show broken

**Solutions**:
1. The seed data uses Unsplash URLs
2. Check your internet connection
3. Images might be blocked by firewall/ad-blocker
4. Replace with your own image URLs

---

## Advanced Configuration

### Customizing Categories

Edit the product categories in two places:

1. **Database** (`supabase/migrations.sql`):
```sql
category TEXT NOT NULL CHECK (category IN ('toys', 'books', 'electronics', 'clothing', 'home', 'food'))
```

2. **Frontend** (`index.html`):
```html
<option value="toys">🧸 Toys</option>
<!-- Add your categories here -->
```

### Changing Theme Colors

Edit CSS variables in `css/styles.css`:

```css
:root {
    --color-christmas-red: #c41e3a;
    --color-christmas-green: #165b33;
    --color-christmas-gold: #d4af37;
    /* Customize these! */
}
```

### Shipping Configuration

Edit in `js/cart-page.js` and `js/checkout.js`:

```javascript
const SHIPPING_COST = 9.99;
const FREE_SHIPPING_THRESHOLD = 50;
const TAX_RATE = 0.08; // 8%
```

---

## Features Checklist

✅ Product catalog with filtering  
✅ Shopping cart functionality  
✅ Anonymous sender system  
✅ Gift message composer (200 char limit)  
✅ Recipient form with validation  
✅ Order confirmation page  
✅ Unique tracking codes  
✅ Order status tracking  
✅ Real-time stock updates  
✅ Payment integration (demo + Stripe)  
✅ Responsive design  
✅ Christmas-themed UI  
✅ Toast notifications  
✅ Loading states  
✅ Error handling  
✅ Accessibility features  

---

## Project Structure

```
Advanced/
├── index.html              # Main catalog page
├── cart.html               # Shopping cart
├── checkout.html           # Checkout form
├── confirmation.html       # Order confirmation
├── tracking.html           # Order tracking
├── css/
│   └── styles.css         # Complete stylesheet
├── js/
│   ├── config.js          # Configuration
│   ├── supabase.js        # Database client
│   ├── catalog.js         # Product listing
│   ├── cart-page.js       # Cart management
│   ├── checkout.js        # Checkout logic
│   ├── confirmation.js    # Confirmation page
│   ├── tracking.js        # Order tracking
│   └── utils.js           # Utility functions
├── supabase/
│   ├── migrations.sql     # Database schema
│   └── seed.sql           # Sample data
├── package.json           # Dependencies
├── vite.config.js         # Build configuration
└── README.md              # Project overview
```

---

## Support & Resources

- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Stripe Docs**: [stripe.com/docs](https://stripe.com/docs)
- **Vite Docs**: [vitejs.dev](https://vitejs.dev)

---

## License

MIT License - Feel free to use this project for personal or commercial purposes!

---

## Next Steps

1. ✅ Complete the setup following this guide
2. 🎨 Customize colors and branding
3. 📦 Add your own products
4. 🚀 Deploy to production
5. 🎄 Share and spread holiday cheer!

---

**Happy Gifting! 🎁**

Made with ❤️ and festive cheer

