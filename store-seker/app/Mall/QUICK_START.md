# 🚀 Quick Start Guide - Mall Shopping Application

## Setup & Installation

### 1. Prerequisites
- Node.js (v14+)
- npm or yarn

### 2. Install Dependencies
```bash
cd app/Mall
npm install
```

### 3. Start Development Server
```bash
npm start
```
The app will open at `http://localhost:3000`

### 4. Backend Connection (Optional)
The app includes sample data as fallback, but for full functionality:
```bash
# Backend should be running at http://localhost:3000/api/malls
# If backend is unavailable, app will use sample data
```

---

## 🎮 How to Use

### Step 1: Login
- **Username:** `john` (or any letters)
- **Password:** `12345` (or any numbers)
- Click "Sign In" to proceed

### Step 2: Browse Malls
- Select a mall from the available options
- See all stores within that mall

### Step 3: Find Products
**Option A: Browse Stores**
- Click "View Store Details" on any store
- See all products with icons

**Option B: Search**
- Use search bar to find stores by name
- Search for product names (e.g., "coffee", "shoes")

**Option C: Filter by Category**
- Use category tabs to filter stores
- See number of stores in each category

### Step 4: Add to Cart
- Click on a store to view details
- Find product and click "Add to Cart"
- You'll see a green toast notification confirming the addition
- Click the cart button (top right) to see your items

### Step 5: Checkout
- In cart panel, click "Proceed to Checkout"
- **Step 1:** Enter shipping details (name, email, phone, address)
- **Step 2:** Choose payment method:
  - 💳 Credit/Debit Card
  - 🅿️ PayPal
  - 📱 Digital Wallet
  - 🏦 Bank Transfer
- **Step 3:** Review your order summary

### Step 6: Complete Payment
- Select a payment method (visual feedback)
- Click "Pay $XX.XX"
- Wait for processing (takes ~2 seconds)
- See success confirmation

### Step 7: Order Confirmation
- View order ID and details
- See all items with icons and quantities
- See total amount and delivery address
- Option to continue shopping

---

## 📊 Sample Test Data

### Malls Available
1. **Westfield Shopping Mall** (Downtown District)
   - 7 stores
   - 4.6 rating

2. **Central Park Shopping Center** (Midtown District)
   - 1 store
   - 4.4 rating

### Popular Stores
- Nike Store (Shoes, Apparel)
- Starbucks Coffee (Beverages, Pastries)
- Apple Store (Electronics, Accessories)
- Sephora Beauty (Cosmetics)
- H&M (Fashion)
- Forever 21 (Casual Clothing)
- Gamestop (Gaming)
- Zara (Premium Fashion)

### Sample Products with Icons
```
Nike Store:
  👟 Air Max 90 Sneakers - $120.00
  👕 Dri-FIT T-Shirt - $35.00
  👖 Nike Sports Shorts - $45.00
  🧦 Running Socks (3 pack) - $25.00

Starbucks Coffee:
  ☕ Caffe Latte - $5.50
  🧊 Iced Coffee - $4.95
  🧁 Blueberry Muffin - $6.50
  🥐 Croissant - $4.25

Apple Store:
  🎧 AirPods Pro - $249.00
  ⌚ Apple Watch - $399.00
  📱 iPhone Case - $39.00
  🔌 USB-C Cable - $19.00
```

---

## 🎨 Visual Features

### Product Icons
Every product displays with a relevant emoji icon:
- 👟 Shoes → Nike, Zara
- ☕ Beverages → Starbucks
- 💄 Cosmetics → Sephora
- 🎮 Gaming → Gamestop
- 🎧 Electronics → Apple, Gamestop
- 👕 Clothing → H&M, Forever 21, Zara

### Toast Notifications
Green success messages appear when:
- Item added to cart
- Quantity updated
- Any successful action

### Animations
Smooth animations for:
- Page transitions
- Cart additions
- Payment processing
- Toast notifications
- Loading states

---

## 💡 Key Features

### ✨ Smart Search
- Real-time search across stores and products
- Search by store name: "Nike", "Starbucks"
- Search by item: "coffee", "shoes", "lipstick"

### 🏷️ Category Filtering
- Filter stores by category
- See count of stores in each category
- All categories available

### ❤️ Favorites
- Bookmark your favorite stores
- Click heart icon to save
- Quick access to favorites

### 🛒 Advanced Cart
- Add/remove items
- Adjust quantities with +/- buttons
- Real-time total calculation
- Product icons in cart

### 💳 Multiple Payment Methods
- Credit Card, PayPal, Wallet, Bank Transfer
- Visual method selection
- Processing feedback
- Success/failure handling (90% success rate)

### 📦 Detailed Order Confirmation
- Order ID with timestamp
- All items with icons and prices
- Delivery address
- Payment method used
- Transaction ID

---

## 🎯 Testing Scenarios

### Test 1: Complete Purchase
1. Login
2. Browse Westfield Mall
3. Add Nike shoes ($120) + Starbucks coffee ($5.50)
4. Proceed to checkout
5. Fill shipping details
6. Select payment method
7. Review and complete

**Expected Result:** Order confirmation with 2 items totaling $125.50

### Test 2: Search Functionality
1. Login
2. Type "coffee" in search
3. Should show Starbucks Coffee

**Expected Result:** Only Starbucks appears

### Test 3: Category Filter
1. Login
2. Select mall
3. Click "Food & Beverage" category
4. Should show only food/beverage stores

**Expected Result:** Only Starbucks appears

### Test 4: Cart Management
1. Add multiple items
2. Increase quantity of one item
3. Decrease another
4. Remove one item

**Expected Result:** Cart updates correctly with new total

### Test 5: Payment Failure (Occasional)
- Try multiple payments - some will fail
- Click back and retry with different method

**Expected Result:** ~10% failure rate, retry capability

---

## 📱 Mobile Usage

The app is fully responsive:
- Works on phones, tablets, desktops
- Touch-friendly buttons
- Adapted layouts for small screens
- Readable text on all sizes

---

## 🔧 Troubleshooting

### App won't load
```
Solution: Check Node.js version (v14+)
Run: node --version
```

### Backend API error shows
```
Solution: Backend is optional
App will use sample data automatically
Or start backend at http://localhost:3000/api/malls
```

### Cart is empty after refresh
```
Note: Cart data is temporary (session only)
To make persistent, localStorage needs to be added
```

### Toast notifications not showing
```
Solution: Check browser console for errors
Ensure ToastContainer is rendered
```

### Styles look broken
```
Solution: Clear browser cache (Ctrl+Shift+Delete)
Ensure App.css is in src/ folder
```

---

## 📞 Quick Reference

| Action | Keys/Buttons |
|--------|-------------|
| Login | Enter username & password |
| Search | Type in search box |
| Filter | Click category tabs |
| Add Item | Click "Add to Cart" |
| View Cart | Click 🛒 Cart button |
| Checkout | Click "Proceed to Checkout" |
| Payment | Select method, click "Pay" |
| Continue | Click "Continue Shopping" |
| Logout | Header user menu |

---

## ✅ Verification Checklist

- ✓ App opens without errors
- ✓ Login works with sample credentials
- ✓ Malls and stores display
- ✓ Search returns results
- ✓ Add to cart shows green notification
- ✓ Cart updates correctly
- ✓ Checkout steps progress properly
- ✓ Payment processing animates
- ✓ Order confirmation displays
- ✓ Icons show on products and items

---

## 🚀 Ready to Use!

Your mall shopping application is ready. Start with the quick start steps above and enjoy testing the complete e-commerce experience!

For detailed technical information, see [IMPLEMENTATION.md](./IMPLEMENTATION.md)

Happy Shopping! 🛍️
