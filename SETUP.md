# ShopHub - E-Commerce Website

A complete, full-stack e-commerce application built with vanilla JavaScript, HTML/CSS on the frontend and Express.js with MongoDB on the backend.

## 🎯 Features

- **User Authentication**: Secure registration and login with session-based auth
- **Product Catalog**: Browse products with detailed information
- **Shopping Cart**: Add, view, and manage products in your cart
- **Order Management**: Complete checkout and order processing
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean Architecture**: Modular JavaScript code, clear separation of concerns

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ and npm
- MongoDB Atlas account (free tier)

### Installation

1. **Clone/Download the project**
   ```bash
   cd project-directory
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env and add your MongoDB Atlas connection string
   ```

3. **Start Backend Server**
   ```bash
   npm start
   # Server runs on http://localhost:5000
   ```

4. **Access the Application**
   - Open `http://localhost:5000` in your browser
   - The frontend is served from the same server

5. **Seed Sample Data**
   - Visit `http://localhost:5000/api/seed` in your browser
   - Or run: `curl -X POST http://localhost:5000/api/seed`

## 📁 Project Structure

```
├── backend/
│   ├── server.js          # Express app and all API routes
│   ├── models.js          # Mongoose schemas for User, Product, Order
│   ├── package.json       # Backend dependencies
│   └── .env               # Environment variables (create from .env.example)
│
├── frontend/
│   ├── index.html         # Single HTML entry point
│   ├── styles.css         # All CSS styling
│   └── js/
│       ├── api.js         # API client for backend communication
│       ├── router.js      # Page routing and rendering logic
│       ├── auth.js        # Authentication state management
│       ├── cart.js        # Shopping cart management
│       └── app.js         # Main application initialization
│
├── SETUP.md               # Detailed setup instructions
└── README.md              # This file
```

## 🔧 Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive styling with CSS Grid & Flexbox
- **Vanilla JavaScript (ES6+)** - No frameworks, pure JS modules
- **localStorage** - Client-side cart persistence

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **express-session** - Session management
- **connect-mongo** - MongoDB session store

## 📚 API Endpoints

### Auth Endpoints
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/user` - Get current user info

### Product Endpoints
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Order Endpoints
- `POST /api/orders` - Create order (requires auth)
- `GET /api/orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get order details (requires auth)

### Utility Endpoints
- `POST /api/seed` - Populate database with sample products

## 🔐 Security Features

- ✅ Password hashing with bcryptjs
- ✅ Secure session management
- ✅ Input validation and sanitization
- ✅ Protected API endpoints
- ✅ HTTP-only session cookies
- ✅ CORS protection
- ✅ User-specific data isolation

## 🎨 Design Highlights

- **Color Scheme**: Professional blue & amber with neutral grays
- **Typography**: System fonts for optimal performance
- **Responsive**: Mobile-first approach, works on all screen sizes
- **Accessibility**: Semantic HTML, form labels, proper contrast
- **UX**: Clear CTAs, loading states, error messages

## 💾 Database Schema

### Users
- username (unique)
- email (unique)
- password (hashed)
- createdAt

### Products
- name
- description
- price
- category
- image URL
- stock quantity
- createdAt

### Orders
- userId (reference to User)
- items (array of products with quantities)
- totalAmount
- status (pending/completed/cancelled)
- shippingAddress (street, city, state, zip, country)
- createdAt

## 🐛 Troubleshooting

**MongoDB Connection Error**
- Check MongoDB Atlas connection string in `.env`
- Whitelist your IP in MongoDB Atlas
- Verify username and password

**CORS Errors**
- Ensure backend is running on port 5000
- Frontend must be accessed at `http://localhost:5000`

**Cart Issues**
- Browser must allow localStorage
- Try clearing browser cache
- Cart data is stored locally per browser

**Port Already in Use**
- Change PORT in `.env` file
- Update backend URL in frontend if changed

## 📝 Testing the Application

1. **Test Registration**: Create a new account
2. **Test Login**: Login with your credentials
3. **Browse Products**: View all products in the catalog
4. **Test Cart**: Add items to cart and verify count
5. **Test Checkout**: Complete an order with shipping info
6. **View Orders**: Check your order history

## 🚀 Deployment

### Backend (Node.js Hosting)
- Vercel, Heroku, AWS EC2, DigitalOcean, etc.
- Update backend URL in frontend API client
- Set environment variables on hosting platform
- Ensure MongoDB Atlas allows connections from your server

### Frontend
- Can be deployed anywhere (included with backend)
- Or separately as static files
- Update API base URL if backend is on different domain

## 📈 Possible Enhancements

- Add product search and filtering
- Implement payment processing (Stripe)
- Add product reviews and ratings
- Create admin dashboard
- Email order confirmations
- Product image uploads
- Wishlist functionality
- User profile management
- Inventory notifications
- Analytics and reporting

## 📄 License

This project is free to use and modify for learning and development purposes.

## 👨‍💻 Code Quality

- **Clean Code**: Clear function names, well-organized modules
- **Error Handling**: Try-catch blocks and proper error messages
- **Comments**: Inline comments for complex logic
- **Modularity**: Separated concerns (auth, cart, routing, API)
- **Reusability**: DRY principles applied throughout

## 🤝 Support

For issues or questions:
1. Check the SETUP.md for detailed troubleshooting
2. Review browser console for error messages
3. Check server logs in terminal
4. Verify database connection

---

**Happy Coding!** 🎉

Build, learn, and scale this e-commerce platform to your needs!
