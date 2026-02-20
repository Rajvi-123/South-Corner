import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Layout from './layouts/Layout'
import LoadingSpinner from './components/LoadingSpinner'

// Lazy load pages for performance
const HomePage = React.lazy(() => import('./pages/HomePage'))
const MenuPage = React.lazy(() => import('./pages/MenuPage'))
const CartPage = React.lazy(() => import('./pages/CartPage'))
const CheckoutPage = React.lazy(() => import('./pages/CheckoutPage'))
const LoginPage = React.lazy(() => import('./pages/LoginPage'))
const RegisterPage = React.lazy(() => import('./pages/RegisterPage'))
const ProfilePage = React.lazy(() => import('./pages/ProfilePage'))
const OrdersPage = React.lazy(() => import('./pages/OrdersPage'))
const OrderDetailPage = React.lazy(() => import('./pages/OrderDetailPage'))

// Admin pages
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'))
const AdminMenu = React.lazy(() => import('./pages/admin/AdminMenu'))
const AdminOrders = React.lazy(() => import('./pages/admin/AdminOrders'))
const AdminUsers = React.lazy(() => import('./pages/admin/AdminUsers'))
const AdminBills = React.lazy(() => import('./pages/admin/AdminBills'))

// Staff pages
const StaffDashboard = React.lazy(() => import('./pages/staff/StaffDashboard'))
const StaffOrders = React.lazy(() => import('./pages/staff/StaffOrders'))

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; requiredRole?: string }> = ({ 
  children, 
  requiredRole 
}) => {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

// Public Route Component (redirect if authenticated)
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
          {/* Public Routes */}
          <Route path="/login" element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          } />

          {/* Main App Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="cart" element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } />
            <Route path="checkout" element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            } />
            <Route path="profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
            <Route path="orders" element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            } />
            <Route path="orders/:id" element={
              <ProtectedRoute>
                <OrderDetailPage />
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="admin" element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="admin/menu" element={
              <ProtectedRoute requiredRole="admin">
                <AdminMenu />
              </ProtectedRoute>
            } />
            <Route path="admin/orders" element={
              <ProtectedRoute requiredRole="admin">
                <AdminOrders />
              </ProtectedRoute>
            } />
            <Route path="admin/users" element={
              <ProtectedRoute requiredRole="admin">
                <AdminUsers />
              </ProtectedRoute>
            } />
            <Route path="admin/bills" element={
              <ProtectedRoute requiredRole="admin">
                <AdminBills />
              </ProtectedRoute>
            } />

            {/* Staff Routes */}
            <Route path="staff" element={
              <ProtectedRoute requiredRole="staff">
                <StaffDashboard />
              </ProtectedRoute>
            } />
            <Route path="staff/orders" element={
              <ProtectedRoute requiredRole="staff">
                <StaffOrders />
              </ProtectedRoute>
            } />
          </Route>

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </div>
    </CartProvider>
  )
}

export default App
