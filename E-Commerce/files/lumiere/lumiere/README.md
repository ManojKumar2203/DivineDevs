# LUMIÈRE — Multi-Page E-Commerce
## Setup Guide

---

## 📁 File Structure

```
lumiere/
├── index.html          ← Home page
├── about.html          ← About page
├── shop.html           ← Shop page (filter, sort, products)
├── contact.html        ← Contact page (form → Supabase)
├── wishlist.html       ← Wishlist page
├── cart.html           ← Cart + Razorpay Checkout
├── css/
│   └── style.css       ← All shared styles
├── js/
│   ├── app.js          ← Supabase, Razorpay, cart, auth logic
│   └── layout.js       ← Shared nav, footer, modals
└── supabase_schema.sql ← Run this in Supabase SQL Editor
```

---

## 🔧 Step 1 — Supabase Setup

1. Go to [supabase.com](https://supabase.com) and create a free project
2. Open **SQL Editor** and paste the contents of `supabase_schema.sql` → Run
3. Go to **Project Settings → API**
4. Copy your **Project URL** and **anon/public key**
5. Open `js/app.js` and replace:

```js
const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_PUBLIC_KEY';
```

### Supabase Tables Created:
| Table | Purpose |
|---|---|
| `products` | Product catalog (seeded with 20 items) |
| `orders` | All orders (Razorpay + COD) |
| `contact_messages` | Contact form submissions |
| `wishlists` | Persistent wishlists (optional) |

---

## 💳 Step 2 — Razorpay Setup

1. Go to [razorpay.com](https://razorpay.com) and create an account
2. Go to **Settings → API Keys** → Generate Test Key
3. Copy your **Key ID** (starts with `rzp_test_`)
4. Open `js/app.js` and replace:

```js
const RAZORPAY_KEY_ID = 'rzp_test_YOUR_KEY_ID';
```

### Payment Methods Supported:
- ✅ UPI / GPay / PhonePe
- ✅ Credit / Debit Cards
- ✅ Net Banking
- ✅ No-Cost EMI
- ✅ Cash on Delivery (COD — handled separately, no Razorpay)

### Payment Flow:
1. User clicks "Proceed to Checkout"
2. Order saved to Supabase with `status: 'pending'`
3. Razorpay modal opens
4. On success → order updated to `status: 'paid'` with payment ID
5. Cart cleared → success screen shown

---

## 🚀 Step 3 — Deploy

### Option A: Netlify Drop (Easiest)
1. Zip the entire `lumiere/` folder
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag & drop the zip → Live instantly!

### Option B: Vercel
```bash
npm i -g vercel
cd lumiere
vercel
```

### Option C: Local testing
```bash
# Any local server works, e.g.:
npx serve .
# or
python -m http.server 3000
```
> ⚠️ Open via `http://localhost:3000` — Razorpay requires a proper origin

---

## 🔐 Auth Notes

- Uses **Supabase Auth** (email + password)
- Session persisted in `localStorage`
- Falls back to local-only mode if Supabase is not configured
- Cart and wishlist saved to `localStorage` across pages

---

## 🧪 Test Razorpay

Use these test card details in test mode:
- **Card:** 4111 1111 1111 1111
- **Expiry:** Any future date
- **CVV:** Any 3 digits
- **OTP:** 1234 (if prompted)

For UPI test: `success@razorpay`

---

## ✅ Features

- [x] 6 individual HTML pages
- [x] Shared CSS, JS, nav, footer via includes
- [x] Supabase: Auth, Products, Orders, Contact forms
- [x] Razorpay: Full payment flow with order tracking
- [x] Cash on Delivery support
- [x] Cart & Wishlist persisted in localStorage
- [x] DB connection status badge
- [x] Mobile responsive
- [x] Toast notifications
- [x] Product filter & sort on Shop page
- [x] Product detail modal
