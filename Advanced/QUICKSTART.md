# 🚀 Quick Start - 5 Minutes to Launch!

Get your Secret Santa Shop running in just 5 minutes!

## Step 1: Install Dependencies (30 seconds)

```bash
npm install
```

## Step 2: Create Supabase Account (2 minutes)

1. Go to **https://supabase.com** and sign up (free)
2. Click **"New Project"**
3. Fill in:
   - Name: `Secret Santa Shop`
   - Password: (choose any strong password)
   - Region: (pick closest to you)
4. Click **"Create new project"** and wait ~2 minutes

## Step 3: Setup Database (1 minute)

1. In Supabase dashboard, click **"SQL Editor"** in left sidebar
2. Click **"New Query"**
3. Open the file `supabase/migrations.sql` in your code editor
4. **Copy ALL the contents** (Ctrl+A, Ctrl+C)
5. **Paste into Supabase SQL editor**
6. Click **"Run"** (bottom right corner)
7. You should see: ✅ "Success. No rows returned"

## Step 4: Add Sample Products (30 seconds)

1. Still in SQL Editor, click **"New Query"** again
2. Open the file `supabase/seed.sql`
3. **Copy ALL contents**
4. **Paste into SQL editor**
5. Click **"Run"**
6. You should see: ✅ "Success. 24 rows affected"

## Step 5: Connect Your App (1 minute)

1. In Supabase, click **"Settings"** (gear icon in sidebar)
2. Click **"API"**
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string starting with `eyJ...`)
4. Open `js/config.js` in your code editor
5. Replace the placeholder values:

```javascript
export const SUPABASE_CONFIG = {
    url: 'PASTE_YOUR_PROJECT_URL_HERE',
    anonKey: 'PASTE_YOUR_ANON_KEY_HERE'
};
```

6. **Save the file** (Ctrl+S)

## Step 6: Launch! (10 seconds)

```bash
npm run dev
```

The app will automatically open in your browser! 🎉

---

## ✅ What You Should See

1. **Homepage** with 24 festive products
2. **Working filters** (category, price, search)
3. **Add to Cart** buttons
4. **Full checkout flow**
5. **Order tracking**

---

## 🎯 Test the Full Flow

1. **Browse** products on homepage
2. **Add items** to cart (watch the cart badge!)
3. Click **Cart** → adjust quantities
4. **Proceed to Checkout**
5. Fill out form:
   - Choose sender type (try "Random Fun Name"!)
   - Write a gift message
   - Enter recipient details (use test data)
   - Click **Complete Order**
6. You'll get a **tracking code** like `XMAS-ABC12345`
7. Go to **Track Order** page
8. Enter your tracking code
9. See full order details! 📦

---

## 💳 Payment Note

The app runs in **demo mode** by default:
- ✅ All features work
- ✅ Orders are created in database
- ✅ No real payment needed
- ✅ Perfect for testing!

To enable real Stripe payments, see `SETUP_GUIDE.md`.

---

## 🎨 Customize Your Shop

### Change Colors
Edit `css/styles.css`:
```css
:root {
    --color-christmas-red: #c41e3a;    /* Your primary color */
    --color-christmas-green: #165b33;  /* Your secondary color */
    --color-christmas-gold: #d4af37;   /* Your accent color */
}
```

### Add Your Products
1. Go to Supabase dashboard
2. Click **"Table Editor"**
3. Click **"products"** table
4. Click **"Insert row"**
5. Fill in product details
6. Refresh your app!

---

## 🚨 Troubleshooting

### "Products not loading"
- ✅ Check `js/config.js` has correct Supabase URL and key
- ✅ Verify migrations ran successfully (green checkmark in SQL editor)
- ✅ Check browser console (F12) for errors

### "Cannot create order"
- ✅ Make sure you ran **both** migration files (migrations.sql AND seed.sql)
- ✅ Fill out ALL required fields in checkout form
- ✅ Check browser console for specific error

### "Images not showing"
- ✅ Check internet connection
- ✅ The seed data uses Unsplash - some networks block these
- ✅ Try disabling ad-blocker temporarily

---

## 📚 Next Steps

- ✅ **Read SETUP_GUIDE.md** for detailed configuration
- ✅ **Read README.md** for feature overview
- ✅ **Customize the theme** to match your brand
- ✅ **Add your own products**
- ✅ **Deploy to production** (see SETUP_GUIDE.md)

---

## 🎄 Features at a Glance

✅ Product catalog with filtering & search  
✅ Shopping cart with quantity management  
✅ Anonymous sender system (3 modes!)  
✅ Gift messages (200 character limit)  
✅ Full checkout process  
✅ Order confirmation with tracking codes  
✅ Real-time order tracking  
✅ Live stock updates  
✅ Mobile responsive  
✅ Christmas themed UI  
✅ Payment integration ready  

---

## 🎁 You're All Set!

Your Secret Santa Shop is ready to spread holiday cheer!

**Questions?** Check the full SETUP_GUIDE.md

**Happy gifting! 🎅🎄**

