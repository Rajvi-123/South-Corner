# Setup Instructions for South Indian Restaurant MERN Application

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **MongoDB** (v5.0 or higher)
- **Git** (for version control)

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd south-indian-restaurant
```

### 2. Install Dependencies

Install all dependencies for both frontend and backend:

```bash
npm run install-all
```

Or install separately:

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 3. Environment Configuration

#### Backend Environment

Create a `.env` file in the `server` directory:

```env
MONGODB_URI=mongodb://localhost:27017/south-indian-restaurant
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
PORT=5000
```

#### Frontend Environment (Optional)

Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Database Setup

Make sure MongoDB is running on your system:

```bash
# Start MongoDB (if using local installation)
mongod

# Or start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
```

### 5. Seed the Database

Populate the database with sample data:

```bash
cd server
node seed.js
```

This will create:
- Default admin user: `admin@restaurant.com` / `admin123`
- Default staff user: `staff@restaurant.com` / `staff123`
- Default customer user: `customer@example.com` / `customer123`
- Sample menu items with categories

## Running the Application

### Development Mode

Start both frontend and backend concurrently:

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:3000

### Individual Services

You can also start services separately:

```bash
# Start backend only
npm run server

# Start frontend only
npm run client
```

## Application Access

### User Panel
- **Homepage**: http://localhost:3000
- **Menu**: http://localhost:3000/menu
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Cart**: http://localhost:3000/cart (requires login)
- **Profile**: http://localhost:3000/profile (requires login)
- **Orders**: http://localhost:3000/orders (requires login)

### Admin Panel
- **Admin Dashboard**: http://localhost:3000/admin
- **Menu Management**: http://localhost:3000/admin/menu
- **Order Management**: http://localhost:3000/admin/orders
- **User Management**: http://localhost:3000/admin/users
- **Bill Management**: http://localhost:3000/admin/bills

### Staff Panel
- **Staff Dashboard**: http://localhost:3000/staff
- **Order Management**: http://localhost:3000/staff/orders

### API Documentation
- **Health Check**: http://localhost:5000/api/health
- **API Base URL**: http://localhost:5000/api

## Features Implemented

### ✅ Completed Features

1. **Authentication System**
   - JWT-based authentication
   - Role-based access control (User/Admin/Staff)
   - Registration and login functionality

2. **Menu Management**
   - CRUD operations for menu items
   - Category-based filtering
   - Search functionality
   - Spice level and nutritional information

3. **Order System**
   - Online ordering with cart functionality
   - Order status tracking
   - Order history
   - Multiple order types (dine-in, takeaway, delivery)

4. **Billing System**
   - Automatic bill generation
   - PDF bill download
   - Tax calculations (GST)
   - Payment status tracking

5. **User Management**
   - Profile management
   - Address management
   - Order history
   - Account settings

6. **Responsive Design**
   - Mobile-first approach
   - Tailwind CSS styling
   - Modern UI components

### 🚧 Pending Features

1. **Admin Panel Enhancements**
   - Advanced analytics dashboard
   - Revenue reports
   - Inventory management

2. **Staff Panel Features**
   - Kitchen order display
   - Real-time order updates
   - Performance metrics

3. **Additional Features**
   - Payment gateway integration
   - Email notifications
   - SMS alerts
   - Loyalty program

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in `.env`
   - Verify MongoDB is accessible on the specified port

2. **Port Already in Use**
   - Change the PORT in server `.env`
   - Kill existing processes on the port

3. **CORS Issues**
   - Ensure frontend URL is in CORS whitelist
   - Check proxy configuration in `vite.config.ts`

4. **JWT Token Issues**
   - Verify JWT_SECRET is set in `.env`
   - Check token expiration settings

### Development Tips

1. **Hot Reload**
   - Frontend supports hot reload out of the box
   - Backend requires manual restart for changes

2. **Database Debugging**
   - Use MongoDB Compass for database visualization
   - Check MongoDB logs for connection issues

3. **API Testing**
   - Use Postman or similar tools for API testing
   - Check network tab in browser for API calls

## Production Deployment

### Environment Variables for Production

```env
NODE_ENV=production
MONGODB_URI=mongodb://your-production-db-url
JWT_SECRET=your-production-jwt-secret
JWT_EXPIRE=7d
PORT=5000
```

### Build Process

```bash
# Build frontend
cd client
npm run build

# Start production server
cd ../server
npm start
```

## Support

For any issues or questions:

1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running and accessible
4. Check network connectivity for API calls

## License

This project is licensed under the MIT License.
