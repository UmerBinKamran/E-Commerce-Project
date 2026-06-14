# ShopHub - Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: MongoDB Atlas Setup (2 minutes)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create account → Create cluster (free tier)
3. Create database user with password
4. Get connection string: `mongodb+srv://user:pass@cluster.mongodb.net/ecommerce`

### Step 2: Configure Backend (1 minute)
```bash
cd backend
# Edit .env file and add:
# MONGODB_URI=your-connection-string-here
# SESSION_SECRET=any-random-string-here
```

### Step 3: Start Backend (2 minutes)
```bash
cd backend
npm start
# You should see: "Server is running on http://localhost:5000"
```

### Step 4: Seed Database
Open in browser: `http://localhost:5000/api/seed`
(You should see: `{"message":"Database seeded successfully","productsAdded":6}`)

### Step 5: Access Application
Open browser: `http://localhost:5000`

---

## 🧪 Quick Test

### Create Account
1. Click "Login" → "Sign up"
2. Enter any username, email, password (6+ chars)
3. Click "Create Account"

### Browse Products
1. Click "Browse Products"
2. See 6 sample products
3. Click "View" on any product

### Add to Cart
1. On product page, set quantity
2. Click "Add to Cart"
3. Watch cart count increase in navbar

### Place Order
1. Click "Cart [X]" in navbar
2. Click "Proceed to Checkout"
3. Fill shipping form (any valid data)
4. Click "Place Order"

---

## 📂 What's Where

| What | Where |
|------|-------|
| Web server & API | `backend/server.js` |
| Database models | `backend/models.js` |
| Configuration | `backend/.env` |
| HTML page | `frontend/index.html` |
| Styling | `frontend/styles.css` |
| JavaScript modules | `frontend/js/` |

---

## 🚀 Start Commands

### Terminal 1 (Backend)
```bash
cd backend
npm start
```

### Terminal 2 (Access Frontend)
```bash
# Just open http://localhost:5000 in your browser
```

---

## 📋 Essential URLs

| Purpose | URL |
|---------|-----|
| App Home | http://localhost:5000 |
| API Base | http://localhost:5000/api |
| Seed Data | http://localhost:5000/api/seed |
| All Products | http://localhost:5000/api/products |

---

## 🔑 Test Credentials

After signup, use your credentials:
```
Email: your-email@example.com
Password: password123 (6+ characters)
```

---

## ❓ Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Can't connect to MongoDB | Check `.env` connection string |
| Port 5000 already in use | Change PORT in `.env` |
| Products not showing | Run seed: `http://localhost:5000/api/seed` |
| CORS error | Make sure backend on port 5000 |
| Cart empty after refresh | Check browser localStorage settings |
| Can't login | Create new account first |

---

## 📖 Full Documentation

- **README.md** - Project overview
- **SETUP.md** - Detailed setup instructions  
- **TESTING.md** - Complete testing guide
- **IMPLEMENTATION_SUMMARY.md** - Technical details

---

## ✅ You're All Set!

The app is ready to use. Start with Step 1 above and you'll be running in 5 minutes.

Questions? Check the documentation files above.

Happy shopping! 🛍️
