# 🐸 Froakie_TCG's Store - Pokemon Trading Cards E-Commerce Website

A complete, fully-functional e-commerce website for selling Pokemon Trading Cards with integrated Razorpay payment gateway.

## ✨ Features

- **Product Management**: Full CRUD operations for managing Pokemon cards
- **Shopping Cart**: Add, remove, and update quantities
- **Secure Checkout**: Integrated with Razorpay payment gateway
- **Admin Panel**: Password-protected admin interface
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Stock Management**: Automatic stock updates after purchases
- **Market Price Comparison**: Show savings compared to market prices
- **Search & Filter**: Find products easily
- **Order Management**: Track all orders with customer details

## 🚀 Quick Start

### 1. Upload to GitHub

1. Create a new repository on GitHub (e.g., `FroakieTCG`)
2. Upload all files from the `Froakie_TCG` folder
3. Go to repository Settings → Pages
4. Select "Deploy from a branch" → Choose `main` branch → Save
5. Your site will be live at: `https://YOUR-USERNAME.github.io/FroakieTCG/`

### 2. Configure Razorpay

**IMPORTANT**: Your Razorpay configuration is already set up with your LIVE key ID, but you need to understand the payment setup:

#### Current Setup (Frontend Only)
- ✅ Customers can make payments
- ✅ Payments appear in your Razorpay dashboard
- ⚠️ No payment signature verification (less secure)
- ⚠️ Payments are not automatically verified

#### What This Means
- Customers can successfully pay through Razorpay
- You'll see payments in your Razorpay dashboard
- You need to manually verify payments in your dashboard
- For production use, you should set up a backend server

#### To Improve Security (Recommended)
Set up a backend server to:
1. Create orders with proper order IDs
2. Verify payment signatures
3. Prevent payment tampering

See: https://razorpay.com/docs/payments/server-integration/

### 3. Customize Your Store

#### Update Contact Information
Edit these files and replace placeholder contact info:
- `index.html` - Footer section
- `cart.html` - Footer section  
- `checkout.html` - Footer section

Replace:
- `froakietcg@gmail.com` → Your email
- `+91 XXXXX XXXXX` → Your phone number
- `@froakie_tcg` → Your Instagram handle

#### Change Admin Password
In `admin.html`, find this line (around line 330):
```javascript
const ADMIN_PASSWORD = 'admin123';
```
Change `'admin123'` to your secure password.

#### Update Razorpay Key (if needed)
In `js/razorpay-config.js`:
```javascript
keyId: 'rzp_live_Rn3w5m3jxnc59J',  // Replace with your key if different
```

## 📁 File Structure

```
Froakie_TCG/
├── index.html              # Main store page
├── cart.html               # Shopping cart
├── checkout.html           # Checkout page
├── admin.html              # Admin panel
├── css/
│   ├── style.css          # Main styles
│   └── admin.css          # Admin panel styles
├── js/
│   ├── data.js            # Data management (localStorage)
│   ├── store.js           # Store functionality
│   ├── cart.js            # Cart functionality
│   ├── checkout.js        # Checkout & payment
│   ├── admin.js           # Admin panel
│   └── razorpay-config.js # Payment configuration
└── README.md              # This file
```

## 🔐 Security Notes

### ⚠️ CRITICAL: Razorpay Secret Key
- Your secret key has been **REMOVED** from the code
- **NEVER** put your secret key in frontend code
- Secret keys should only be on backend servers
- The current setup works but is less secure

### Admin Panel
- Default password: `admin123`
- Change it immediately in `admin.html`
- Password is stored in browser session only

### Data Storage
- All data stored in browser's localStorage
- Data is device-specific
- Clearing browser data will reset everything
- For production, use a real database

## 💳 Payment Flow

1. Customer adds items to cart
2. Proceeds to checkout
3. Fills in shipping information
4. Clicks "Place Order & Pay"
5. Razorpay payment modal opens
6. Customer completes payment
7. Order is saved locally
8. Stock is automatically updated

## 🛠️ Admin Panel

Access: `https://YOUR-SITE-URL/admin.html`

Features:
- Add new products
- Edit existing products
- Delete products
- Update stock levels
- View statistics
- Upload product images

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🐛 Troubleshooting

### Payments Not Showing Up
1. Check your Razorpay dashboard
2. Verify you're using the correct Key ID
3. Ensure you're in LIVE mode (not TEST mode)
4. Check browser console for errors

### Website Not Loading
1. Ensure all files are uploaded to GitHub
2. Check GitHub Pages is enabled
3. Wait 5-10 minutes for deployment
4. Clear browser cache

### Admin Panel Not Working
1. Check if password is correct
2. Clear browser cache
3. Try incognito/private mode

## 📞 Support

For Razorpay issues:
- Dashboard: https://dashboard.razorpay.com
- Docs: https://razorpay.com/docs
- Support: https://razorpay.com/support

## 📄 License

This project is for personal/commercial use. Modify as needed for your store.

## 🎯 Next Steps

1. ✅ Upload to GitHub
2. ✅ Enable GitHub Pages
3. ✅ Update contact information
4. ✅ Change admin password
5. ✅ Add your products
6. ✅ Test payment flow
7. ✅ Share your store link!

---

**Made with ❤️ for Pokemon TCG collectors**

🐸 Happy Selling!
