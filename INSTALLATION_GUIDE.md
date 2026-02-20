# Step-by-Step Installation Guide

## Prerequisites

Before starting, make sure you have these installed:

### 1. Node.js (v16 or higher)
- Download from: https://nodejs.org/
- Verify installation: `node --version`
- Should show v16.x.x or higher

### 2. MongoDB (v5.0 or higher)
- Download from: https://www.mongodb.com/try/download/community
- OR install via package manager:
  - **Windows**: Download and run installer
  - **macOS**: `brew install mongodb-community`
  - **Linux**: `sudo apt-get install mongodb`
- Verify installation: `mongod --version`

### 3. Git (Optional but recommended)
- Download from: https://git-scm.com/
- Verify installation: `git --version`

---

## Step 1: Navigate to Project Directory

```bash
cd "e:\South Corner"
```

---

## Step 2: Install All Dependencies

### Option A: Install All at Once (Recommended)
```bash
npm run install-all
```

### Option B: Install Separately
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd server
npm install

# Go back to root
cd ..

# Install frontend dependencies
cd client
npm install

# Go back to root
cd ..
```

---

## Step 3: Setup Environment Variables

### 3.1 Backend Environment (.env file)
Create/edit `server/.env` file:

```env
MONGODB_URI=mongodb://localhost:27017/south-indian-restaurant
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
PORT=5000
```

### 3.2 Frontend Environment (.env file)
Create/edit `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Step 4: Start MongoDB

### Option A: Start MongoDB Service
```bash
# Windows
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Option B: Start MongoDB Manually
```bash
# Open new terminal and run:
mongod
```

### Verify MongoDB is Running
Open browser and go to: http://localhost:27017
You should see: "It looks like you are trying to access MongoDB over HTTP on the native driver port."

---

## Step 5: Seed the Database (One-time setup)

```bash
cd server
node seed.js
```

You should see output like:
```
Connected to MongoDB
Cleared existing data
Created 3 users
Created 18 menu items
Database seeded successfully!

Default Login Credentials:
Admin: admin@restaurant.com / admin123
Staff: staff@restaurant.com / staff123
Customer: customer@example.com / customer123
```

---

## Step 6: Start the Application

### Option A: Start Both Frontend and Backend Together (Recommended)
```bash
# From root directory
npm run dev
```

### Option B: Start Separately

**Start Backend (Terminal 1):**
```bash
npm run server
```
You should see: `Server running on port 5000`

**Start Frontend (Terminal 2):**
```bash
npm run client
```
You should see: `VITE v4.x.x ready in xxx ms`

---

## Step 7: Access the Application

### Frontend Application
- **Main App**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Menu**: http://localhost:3000/menu
- **Cart**: http://localhost:3000/cart

### Backend API
- **API Base**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

### Admin Panel (Login with admin credentials)
- **Admin Dashboard**: http://localhost:3000/admin
- **Menu Management**: http://localhost:3000/admin/menu
- **Order Management**: http://localhost:3000/admin/orders

### Staff Panel (Login with staff credentials)
- **Staff Dashboard**: http://localhost:3000/staff

---

## Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@restaurant.com | admin123 |
| Staff | staff@restaurant.com | staff123 |
| Customer | customer@example.com | customer123 |

---

## Troubleshooting

### Problem 1: "Port already in use"
**Solution:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use different ports in .env files
```

### Problem 2: "MongoDB connection failed"
**Solutions:**
1. Make sure MongoDB is running
2. Check MongoDB service status
3. Verify connection string in `server/.env`
4. Try connecting with MongoDB Compass

### Problem 3: "Module not found" errors
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### Problem 4: "CORS errors"
**Solutions:**
1. Check that frontend is running on port 3000
2. Verify CORS settings in server.js
3. Check API URL in client/.env

### Problem 5: "Permission denied" errors
**Solutions:**
1. Run command prompt as Administrator
2. Check folder permissions
3. Use PowerShell instead of Command Prompt

---

## Verification Steps

### 1. Check Backend is Working
Open browser: http://localhost:5000/api/health
Should return: `{"status":"ok","message":"API is running"}`

### 2. Check Frontend is Working
Open browser: http://localhost:3000
Should see the restaurant homepage

### 3. Test Login

1. Go to http://localhost:3000/login
2. Enter admin credentials
3. Should redirect to dashboard

### 4. Test Menu
1. Go to http://localhost:3000/menu
2. Should see menu items with categories
3. Try adding items to cart

---

## Development Workflow

### Making Changes:
1. **Backend changes**: Server auto-restarts with nodemon
2. **Frontend changes**: Browser auto-refreshes with Vite

### Database Management:
```bash
# Reset database
cd server
node seed.js

# Access MongoDB shell
mongo
use south-indian-restaurant
db.users.find()  # View users
db.menuitems.find()  # View menu items
```

### Logs and Debugging:
- **Backend logs**: Check terminal where server is running
- **Frontend logs**: Check browser developer console
- **Database logs**: Check MongoDB logs

---

## Next Steps

Once everything is running:

1. **Explore the Features**: Browse through different user roles
2. **Test the Workflow**: Try placing an order as a customer
3. **Check Admin Panel**: Manage menu items and orders
4. **Customize**: Modify colors, add new menu items, etc.

---

## Need Help?

If you encounter any issues:

1. Check the terminal error messages
2. Verify all steps were followed correctly
3. Ensure MongoDB is running
4. Check that all environment variables are set
5. Try the troubleshooting steps above

The application should now be fully functional! 🎉
