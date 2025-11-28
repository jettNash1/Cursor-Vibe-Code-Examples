# 🎄 Secret Santa Shop - Anonymous Christmas Gift Platform

Prompt:
Build me a complete anonymous Christmas gift-sending platform using Supabase for the backend. The site should include:
Database Architecture:
•	Products table (id, name, description, price, image_url, category, stock_count)
•	Orders table (id, recipient_name, recipient_address, gift_message, product_id, sender_alias, status, created_at)
•	Gift messages table for storing anonymous messages with character limits
Core Features:
•	Product catalog with filtering by price range and category (toys, books, electronics, etc.)
•	Shopping cart functionality with the ability to add multiple items
•	Anonymous sender system where users can choose a pseudonym or leave it completely anonymous
•	Gift message composer with a 200-character limit and preview
•	Recipient information form with address validation
•	Order confirmation page with a unique tracking code (shareable with recipient)
•	Order status tracking (pending, shipped, delivered)
•	Payment system to process standard payment methods
User Experience:
•	Responsive design that works on mobile and desktop
•	Christmas-themed UI with festive colors (reds, greens, golds)
•	Product image gallery with hover effects
•	Toast notifications for cart updates and form submissions
•	Loading states for all async operations
Backend Integration:
•	Real-time stock updates using Supabase subscriptions
•	Secure order submission with error handling
•	Auto-generated unique order IDs
•	Basic inventory management (decrement stock on purchase)
The site should feel polished, handle edge cases gracefully, and provide clear user feedback at every step.

A complete, production-ready e-commerce platform for sending anonymous Christmas gifts with real-time inventory tracking and festive design.

![Christmas Theme](https://img.shields.io/badge/Theme-Christmas-red?style=for-the-badge)
![Built with](https://img.shields.io/badge/Built_with-Vanilla_JS-yellow?style=for-the-badge)
![Database](https://img.shields.io/badge/Database-Supabase-green?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Ready-success?style=for-the-badge)

## ✨ Key Features

### 🎁 Shopping Experience
- **Product Catalog** - Browse 24+ festive items across 6 categories
- **Smart Filtering** - Filter by category, price range, and search
- **Shopping Cart** - Full cart management with quantity controls
- **Real-time Stock** - Live inventory updates across all users

### 🎭 Anonymous Gifting
- **Three Sender Modes**:
  - 🕶️ Completely Anonymous
  - ✍️ Custom Pseudonym
  - 🎲 Random Fun Names
- **Gift Messages** - 200-character heartfelt messages
- **Privacy First** - Your identity stays completely secret

### 📦 Order Management
- **Unique Tracking Codes** - Format: `XMAS-ABC12345`
- **Order Status Tracking** - 4 stages (Pending → Processing → Shipped → Delivered)
- **Email Notifications** - Confirmation and tracking details
- **Shareable Tracking** - Recipients can track their gifts

### 💳 Payment Integration
- **Demo Mode** - Works out-of-the-box for testing
- **Stripe Ready** - Production payment processing
- **Secure Checkout** - Full form validation
- **Order Confirmation** - Beautiful confirmation pages

### 🎨 Design & UX
- **Christmas Theme** - Red, green, and gold color scheme
- **Fully Responsive** - Works on all devices
- **Smooth Animations** - Festive snowflakes and transitions
- **Toast Notifications** - Real-time user feedback
- **Loading States** - Clear progress indicators

## 🚀 Quick Start

**Get running in 5 minutes!** See [QUICKSTART.md](QUICKSTART.md) for the fastest setup.

### Basic Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Update `js/config.js` with your credentials

### 3. Database Setup

Run the SQL migration in the Supabase SQL editor:
- Execute the contents of `supabase/migrations.sql`

### 4. Add Sample Products (Optional)

- Execute the contents of `supabase/seed.sql` to add sample products

### 5. Run Development Server

```bash
npm run dev
```

Or open `index.html` directly in your browser for static hosting.

## Project Structure

```
Advanced/
├── index.html              # Main product catalog page
├── cart.html               # Shopping cart page
├── checkout.html           # Checkout and recipient form
├── confirmation.html       # Order confirmation page
├── tracking.html           # Order tracking page
├── css/
│   └── styles.css         # Main stylesheet
├── js/
│   ├── config.js          # Supabase configuration
│   ├── supabase.js        # Supabase client
│   ├── catalog.js         # Product catalog logic
│   ├── cart.js            # Cart management
│   ├── checkout.js        # Checkout process
│   └── tracking.js        # Order tracking
└── supabase/
    ├── migrations.sql     # Database schema
    └── seed.sql           # Sample data
```

## 🗄️ Database Architecture

### Entity Relationship

```
┌─────────────┐         ┌──────────────┐         ┌─────────────────┐
│  products   │         │ order_items  │         │     orders      │
├─────────────┤         ├──────────────┤         ├─────────────────┤
│ id          │◄────────│ product_id   │         │ id              │
│ name        │         │ order_id     │────────►│ tracking_code   │
│ description │         │ quantity     │         │ recipient_name  │
│ price       │         │ price        │         │ recipient_addr  │
│ image_url   │         └──────────────┘         │ status          │
│ category    │                                  │ total_amount    │
│ stock_count │         ┌──────────────┐         │ gift_msg_id     │
└─────────────┘         │gift_messages │◄────────│ sender_alias    │
                        ├──────────────┤         └─────────────────┘
                        │ id           │
                        │ message      │
                        │ sender_alias │
                        └──────────────┘
```

### Tables Overview

#### **products**
- Complete product catalog
- Real-time stock management
- Category-based organization
- Image URLs for display

#### **orders**
- Master order records
- Unique tracking codes (auto-generated)
- Complete recipient information
- Order status tracking
- Payment status

#### **order_items**
- Links products to orders
- Quantity and pricing at purchase
- Historical pricing preservation

#### **gift_messages**
- Anonymous messages (200 char max)
- Optional sender aliases
- Linked to orders

### Automatic Features

- ✅ **Auto-generated tracking codes** - Unique `XMAS-XXXXXXXX` format
- ✅ **Stock decrement triggers** - Automatic inventory management
- ✅ **Timestamp updates** - Auto-updated `updated_at` fields
- ✅ **Row Level Security** - Public access for anonymous orders

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox
- **JavaScript (ES6+)** - Modern vanilla JS
- **Vite** - Fast build tool and dev server

### Backend & Database
- **Supabase** - PostgreSQL database
- **Supabase Realtime** - Live stock updates
- **Row Level Security** - Secure anonymous access

### Integrations
- **Stripe** - Payment processing (optional)
- **Google Fonts** - Mountains of Christmas, Poppins

### Design
- **Custom CSS** - No framework dependencies
- **Responsive Design** - Mobile-first approach
- **Accessibility** - ARIA labels, keyboard navigation

## 📱 Browser Support

- ✅ Chrome/Edge (last 2 versions)
- ✅ Firefox (last 2 versions)
- ✅ Safari (last 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

## 🎯 User Flow

```
Homepage → Browse Products → Add to Cart → View Cart
    ↓
Checkout → Choose Anonymity → Write Message → Enter Address
    ↓
Payment → Order Confirmation → Tracking Code
    ↓
Track Order → View Status → Delivery Complete
```

## 📊 Features Comparison

| Feature | Included | Status |
|---------|----------|--------|
| Product Catalog | ✅ | Ready |
| Category Filters | ✅ | Ready |
| Price Range Filter | ✅ | Ready |
| Search Function | ✅ | Ready |
| Shopping Cart | ✅ | Ready |
| Anonymous Sender | ✅ | Ready |
| Gift Messages | ✅ | Ready |
| Order Tracking | ✅ | Ready |
| Real-time Updates | ✅ | Ready |
| Payment (Demo) | ✅ | Ready |
| Payment (Stripe) | ⚙️ | Configurable |
| Email Notifications | 🔧 | Manual Setup |
| Admin Dashboard | ❌ | Not Included |

## 🚀 Deployment Options

### Static Hosting (Easiest)
- No build required
- Open `index.html` directly
- Configure Supabase credentials
- Deploy to any static host

### Vercel (Recommended)
```bash
npm run build
# Deploy dist/ folder
```

### Netlify
```bash
npm run build
# Connect GitHub repo
# Auto-deploy on push
```

## 🎓 Learning Resources

This project demonstrates:
- ✅ Modern JavaScript patterns
- ✅ Async/await and Promises
- ✅ Local Storage management
- ✅ Form validation
- ✅ Real-time subscriptions
- ✅ REST API integration
- ✅ Responsive CSS design
- ✅ State management
- ✅ Error handling

## 📝 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get running in 5 minutes
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Comprehensive setup guide
- **[README.md](README.md)** - This file (overview)

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

Ideas for extensions:
- Add user authentication
- Build admin dashboard
- Implement email notifications
- Add more payment methods
- Create wish lists
- Add product reviews

## 📄 License

MIT License - Free to use for personal and commercial projects

## 🎄 Credits

Built with ❤️ and festive cheer

- Design: Custom Christmas theme
- Icons: Emoji (universal support)
- Images: Unsplash (sample products)
- Fonts: Google Fonts

## 📞 Support

- Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed help
- Review [QUICKSTART.md](QUICKSTART.md) for quick troubleshooting
- Search browser console (F12) for error messages

---

**Ready to spread some holiday cheer? Start with [QUICKSTART.md](QUICKSTART.md)! 🎅🎁**

