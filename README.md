# South Indian Restaurant - MERN Stack Application

A complete full-stack web application for a modern South Indian restaurant with online ordering system.

## Features

- **User Panel**: Browse menu, place orders, track orders, view order history
- **Admin Panel**: Manage menu items, categories, orders, and users
- **Staff Panel**: View and update order status
- **Billing System**: Automatic bill generation with PDF download
- **Authentication**: JWT-based role-based access control
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Tech Stack

- **Frontend**: React.js, React Router, Axios, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT
- **PDF Generation**: Puppeteer

## Project Structure

```
south-indian-restaurant/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable components
│       ├── pages/         # Page components
│       ├── layouts/       # Layout components
│       ├── routes/        # Route configuration
│       ├── services/      # API services
│       ├── context/       # React context
│       ├── hooks/         # Custom hooks
│       └── assets/        # Static assets
├── server/                # Node.js backend
│   ├── controllers/       # Route controllers
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── config/           # Configuration files
│   └── utils/            # Utility functions
└── package.json          # Root package.json
```

## Installation

1. Clone the repository
2. Run `npm run install-all` to install all dependencies
3. Set up environment variables (see below)
4. Run `npm run dev` to start both frontend and backend

## Environment Variables

Create a `.env` file in the `server` directory:

```
MONGODB_URI=mongodb://localhost:27017/south-indian-restaurant
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRE=7d
NODE_ENV=development
PORT=5000
```

## Usage

- Frontend runs on http://localhost:3000
- Backend API runs on http://localhost:5000
- Admin panel: http://localhost:3000/admin
- Staff panel: http://localhost:3000/staff

## Default Admin Credentials

- Email: admin@restaurant.com
- Password: admin123

## Default Staff Credentials

- Email: staff@restaurant.com
- Password: staff123
