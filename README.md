# Green Store E-Commerce Platform

A full-stack e-commerce application connecting farmers directly with customers. Built with React, Node.js, Express, and MongoDB.

## Features

### For Customers
- Browse products from local farmers
- Search and filter products by category
- View farmer profiles and their products
- Add products to cart and checkout
- GPS-based location setting for delivery
- Track order status
- Leave reviews for products

### For Farmers
- Dashboard with sales analytics
- Add, edit, and delete products
- Manage product inventory and pricing
- View and manage customer orders
- Update farm profile and details

### Technical Features
- Progressive Web App (PWA) with offline support
- JWT-based authentication with refresh tokens
- Responsive design for all devices
- Real-time form validation
- Image caching for better performance

## Tech Stack

### Frontend
- React 19 with Vite
- React Router v7
- Tailwind CSS v4
- Axios for API calls
- React Hot Toast for notifications
- Lucide React for icons
- PWA support with vite-plugin-pwa

### Backend
- Node.js with Express 5
- MongoDB with Mongoose 9
- JWT for authentication
- bcrypt for password hashing
- CORS enabled

## Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB (local or Atlas)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd green-store-ecom
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Configure backend environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets
```

4. Install frontend dependencies
```bash
cd ../frontend
npm install
```

5. Configure frontend environment
```bash
cp .env.example .env
# Edit .env if needed (defaults to localhost:5000)
```

### Running the Application

1. Start MongoDB (if running locally)

2. Start the backend server
```bash
cd backend
npm run dev
```

3. Start the frontend development server
```bash
cd frontend
npm run dev
```

4. Open http://localhost:5173 in your browser

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/logout` - Logout user
- `POST /api/v1/auth/refresh-token` - Refresh access token
- `GET /api/v1/auth/profile` - Get current user profile
- `PUT /api/v1/auth/profile` - Update profile
- `PUT /api/v1/auth/location` - Update location
- `PUT /api/v1/auth/farm-details` - Update farm details (farmers only)
- `GET /api/v1/auth/farmers/:farmerId` - Get farmer public profile

### Products
- `GET /api/v1/products` - Get all products (with search, filter, pagination)
- `GET /api/v1/products/:id` - Get single product
- `POST /api/v1/products` - Create product (farmers only)
- `PUT /api/v1/products/:id` - Update product (owner only)
- `DELETE /api/v1/products/:id` - Delete product (owner only)
- `GET /api/v1/products/my/products` - Get farmer's products
- `GET /api/v1/products/farmer/:farmerId` - Get products by farmer
- `GET /api/v1/products/categories/list` - Get product categories
- `GET /api/v1/products/search/query` - Search products
- `PUT /api/v1/products/:id/price` - Update product price
- `PUT /api/v1/products/:id/stock` - Update product stock

### Orders
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders/my-orders` - Get customer's orders
- `GET /api/v1/orders/farmer-orders` - Get orders for farmer's products
- `GET /api/v1/orders/:id` - Get order details
- `PUT /api/v1/orders/:id/status` - Update order status
- `PUT /api/v1/orders/:id/cancel` - Cancel order
- `GET /api/v1/orders/stats/farmer` - Get farmer order statistics

### Reviews
- `POST /api/v1/reviews` - Create review
- `GET /api/v1/reviews/product/:productId` - Get product reviews
- `PUT /api/v1/reviews/:id` - Update review
- `DELETE /api/v1/reviews/:id` - Delete review
- `POST /api/v1/reviews/:id/helpful` - Mark review as helpful

## Project Structure

```
green-store-ecom/
├── backend/
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── db/            # Database connection
│   │   ├── middlewares/   # Auth, error handling
│   │   ├── models/        # Mongoose schemas
│   │   ├── routes/        # API routes
│   │   ├── services/      # Business logic
│   │   └── utils/         # Helper functions
│   ├── app.js             # Express app setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── context/       # React context providers
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── public/            # Static assets
│   ├── index.html
│   └── package.json
└── README.md
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/green-store
JWT_SECRET=your-jwt-secret
JWT_REFRESH_SECRET=your-refresh-secret
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api/v1
```

## PWA Features

The application is a Progressive Web App with:
- Installable on mobile and desktop
- Offline caching for static assets
- API response caching
- Custom app icons and splash screens

## License

MIT
