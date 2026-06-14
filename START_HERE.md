# ShopHub E-Commerce Setup Guide

## Project Structure

```
project/
├── backend/
│   ├── server.js          # Express server and routes
│   ├── models.js          # Mongoose schemas (User, Product, Order)
│   ├── package.json
│   ├── .env.example
│   └── .env (create this)
└── frontend/
    ├── index.html         # Main HTML page
    ├── styles.css         # All styling
    └── js/
        ├── api.js         # API client utilities
        ├── router.js      # Page routing and rendering
        ├── auth.js        # Authentication state management
        ├── cart.js        # Shopping cart management
        └── app.js         # Main application entry point
```

## Prerequisites

- Node.js (v14+) and npm
- MongoDB Atlas account (free tier available)
- A code editor

## Setup Steps

### 1. Create MongoDB Atlas Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or sign in
3. Create a new project
4. Create a new cluster (M0 free tier)
5. Create a database user with username and password
6. Get your connection string:
   - Click "Connect" → "Drivers" → "Node.js"
   - Copy the connection string
   - Replace `<password>` with your database password
   - Replace `<username>` with your database username
   - Example: `mongodb+srv://username:password@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority`

### 2. Setup Backend Environment

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create a `.env` file by copying `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Edit `.env` and add your MongoDB Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority
   SESSION_SECRET=your-super-secret-key-change-this-to-something-secure
   NODE_ENV=development
   PORT=5000
   ```

4. The backend dependencies are already installed from npm install

### 3. Seed Sample Data

When you start the backend for the first time, you'll need to populate the database with sample products:

```bash
# Start the backend server
npm start

# In another terminal, seed the database
curl -X POST http://localhost:5000/api/seed
```

Or visit `http://localhost:5000/api/seed` in your browser.

### 4. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Access the Frontend:**
- Open `http://localhost:5000` in your browser
- The backend serves the static frontend files

## Features Implemented

✅ **User Authentication**
- User registration with validation
- Secure login with session management
- Password hashing with bcryptjs
- Logout functionality

✅ **Product Browsing**
- Browse all products with pagination
- View detailed product information
- Product categories and descriptions
- Stock availability tracking

✅ **Shopping Cart**
- Add/remove products from cart
- Persistent cart storage (localStorage)
- Real-time cart count display
- Cart summary with total price

✅ **Order Processing**
- Checkout with shipping address collection
- Order creation and storage
- Order history for users
- Status tracking for orders

✅ **Security**
- Secure password hashing
- Session-based authentication
- Protected API endpoints
- Input validation and error handling
- CORS protection

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/user` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details

### Orders
- `POST /api/orders` - Create new order (authenticated)
- `GET /api/orders` - Get user's orders (authenticated)
- `GET /api/orders/:id` - Get order details (authenticated)

### Utilities
- `POST /api/seed` - Seed database with sample products

## Database Schema

### Users Collection
```javascript
{
  username: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Products Collection
```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String (URL),
  stock: Number,
  createdAt: Date
}
```

### Orders Collection
```javascript
{
  userId: ObjectId (ref: User),
  items: [
    {
      productId: ObjectId (ref: Product),
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  totalAmount: Number,
  status: String (pending/completed/cancelled),
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  createdAt: Date
}
```

## Troubleshooting

### MongoDB Connection Error
- Verify your connection string in `.env`
- Check MongoDB Atlas IP whitelist settings (allow all IPs: 0.0.0.0/0)
- Ensure database user credentials are correct

### CORS Errors
- Make sure backend is running on port 5000
- Frontend is configured to make requests to `http://localhost:5000`

### Port Already in Use
- Change the PORT in `.env` if 5000 is taken
- Update CORS origin in backend if you change the port

### Cart not persisting
- The app uses localStorage for cart data
- Clear browser cache if experiencing issues
- Storage persists only within the same browser/device

## Development Notes

- **Frontend**: Pure HTML, CSS, and vanilla JavaScript - no frameworks
- **Backend**: Express.js with MongoDB and Mongoose
- **State Management**: Client-side cart uses localStorage, server-side session for auth
- **Styling**: Mobile-responsive with CSS Grid and Flexbox
- **Error Handling**: Try-catch blocks for async operations, user-friendly error messages

## Next Steps

To extend this application:
1. Add payment processing (Stripe integration)
2. Implement product search and filtering
3. Add product reviews and ratings
4. Implement admin dashboard
5. Add email notifications
6. Implement password reset functionality
7. Add product images upload feature
8. Implement user profiles and address book

## Support

For issues or questions:
1. Check browser console for error messages
2. Check server terminal output
3. Verify MongoDB connection
4. Ensure all files are in correct directories
