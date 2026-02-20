import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Clock, CheckCircle, XCircle, Truck, ChefHat, Eye, Download } from 'lucide-react'

interface Order {
  _id: string
  orderNumber: string
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  totalAmount: number
  subtotal: number
  tax: number
  deliveryFee: number
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out-for-delivery' | 'delivered' | 'cancelled'
  orderType: 'dine-in' | 'takeaway' | 'delivery'
  deliveryAddress?: {
    street: string
    city: string
    state: string
    pincode: string
  }
  createdAt: string
  estimatedDeliveryTime?: string
  paymentStatus: 'pending' | 'paid' | 'refunded'
  paymentMethod: 'cash' | 'card' | 'upi' | 'wallet'
}

const OrdersPage: React.FC = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  // Mock data for demonstration
  useEffect(() => {
    const mockOrders: Order[] = [
      {
        _id: '1',
        orderNumber: 'ORD-2024-001',
        customerInfo: {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '9876543210'
        },
        items: [
          { name: 'Masala Dosa', quantity: 2, price: 80 },
          { name: 'Plain Idly', quantity: 1, price: 50 },
          { name: 'Filter Coffee', quantity: 2, price: 30 }
        ],
        totalAmount: 270,
        subtotal: 210,
        tax: 10.5,
        deliveryFee: 49.5,
        status: 'delivered',
        orderType: 'delivery',
        deliveryAddress: {
          street: '123 Main St',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560001'
        },
        createdAt: '2024-01-15T10:30:00Z',
        estimatedDeliveryTime: '2024-01-15T11:30:00Z',
        paymentStatus: 'paid',
        paymentMethod: 'upi'
      },
      {
        _id: '2',
        orderNumber: 'ORD-2024-002',
        customerInfo: {
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '9876543211'
        },
        items: [
          { name: 'South Indian Thali', quantity: 1, price: 150 },
          { name: 'Masala Tea', quantity: 1, price: 25 }
        ],
        totalAmount: 175,
        subtotal: 175,
        tax: 8.75,
        deliveryFee: 0,
        status: 'preparing',
        orderType: 'takeaway',
        createdAt: '2024-01-15T12:15:00Z',
        paymentStatus: 'paid',
        paymentMethod: 'card'
      },
      {
        _id: '3',
        orderNumber: 'ORD-2024-003',
        customerInfo: {
          name: 'Mike Johnson',
          email: 'mike@example.com',
          phone: '9876543212'
        },
        items: [
          { name: 'Onion Uttapam', quantity: 1, price: 85 },
          { name: 'Medu Vada', quantity: 1, price: 40 }
        ],
        totalAmount: 125,
        subtotal: 125,
        tax: 6.25,
        deliveryFee: 0,
        status: 'confirmed',
        orderType: 'dine-in',
        createdAt: '2024-01-15T14:00:00Z',
        paymentStatus: 'pending',
        paymentMethod: 'cash'
      }
    ]

    setTimeout(() => {
      setOrders(mockOrders)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-gray-500" />
      case 'confirmed':
        return <CheckCircle className="w-5 h-5 text-blue-500" />
      case 'preparing':
        return <ChefHat className="w-5 h-5 text-orange-500" />
      case 'ready':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'out-for-delivery':
        return <Truck className="w-5 h-5 text-purple-500" />
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const handleDownloadBill = (order: Order) => {
    // Generate and download actual PDF bill
    generatePDFBill(order)
  }

  const generatePDFBill = (order: Order) => {
    // Create bill content as HTML
    const billContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Bill - ${order.orderNumber}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .bill-info { margin-bottom: 20px; }
          .items-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .items-table th, .items-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          .items-table th { background-color: #f2f2f2; }
          .total-section { margin-top: 20px; }
          .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>South Indian Restaurant</h1>
          <h2>TAX INVOICE</h2>
          <p>Bill Number: BILL-${order.orderNumber}</p>
          <p>Order Number: ${order.orderNumber}</p>
          <p>Date: ${new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
        
        <div class="bill-info">
          <h3>Customer Information</h3>
          <p>Name: ${order.customerInfo.name}</p>
          <p>Email: ${order.customerInfo.email}</p>
          <p>Phone: ${order.customerInfo.phone}</p>
          ${order.deliveryAddress ? `<p>Delivery Address: ${order.deliveryAddress.street}, ${order.deliveryAddress.city}, ${order.deliveryAddress.state} - ${order.deliveryAddress.pincode}</p>` : ''}
        </div>
        
        <div class="items-section">
          <h3>Order Details</h3>
          <table class="items-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td>₹${item.price.toFixed(2)}</td>
                  <td>₹${(item.price * item.quantity).toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        
        <div class="total-section">
          <h3>Payment Summary</h3>
          <p>Subtotal: ₹${order.subtotal.toFixed(2)}</p>
          <p>Tax (5% GST): ₹${order.tax.toFixed(2)}</p>
          ${order.deliveryFee > 0 ? `<p>Delivery Fee: ₹${order.deliveryFee.toFixed(2)}</p>` : ''}
          <p><strong>Total Amount: ₹${order.totalAmount.toFixed(2)}</strong></p>
          <p>Payment Method: ${order.paymentMethod}</p>
          <p>Payment Status: ${order.paymentStatus}</p>
          <p>Order Type: ${order.orderType}</p>
        </div>
        
        <div class="footer">
          <p>Thank you for your order!</p>
          <p>South Indian Restaurant | GSTIN: 29AAAPL1234C1ZV</p>
        </div>
      </body>
      </html>
    `

    // Create a blob and download
    const blob = new Blob([billContent], { type: 'text/html' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Bill-${order.orderNumber}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending'
      case 'confirmed':
        return 'Confirmed'
      case 'preparing':
        return 'Preparing'
      case 'ready':
        return 'Ready'
      case 'out-for-delivery':
        return 'Out for Delivery'
      case 'delivered':
        return 'Delivered'
      case 'cancelled':
        return 'Cancelled'
      default:
        return 'Unknown'
    }
  }

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 text-gray-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'preparing':
        return 'bg-orange-100 text-orange-800'
      case 'ready':
        return 'bg-green-100 text-green-800'
      case 'out-for-delivery':
        return 'bg-purple-100 text-purple-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please login to view your orders.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600 mt-2">Track and manage your food orders</p>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Clock className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-600 mb-6">Start by ordering some delicious food from our menu!</p>
            <a href="/menu" className="btn btn-primary">
              Browse Menu
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{order.orderNumber}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(order.status)}
                          {getStatusText(order.status)}
                        </span>
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Placed on {formatDate(order.createdAt)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.orderType === 'delivery' ? 'Delivery' : order.orderType === 'takeaway' ? 'Takeaway' : 'Dine-in'}
                    </p>
                  </div>
                  
                  <div className="mt-4 lg:mt-0 flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="text-xl font-bold text-gray-900">₹{order.totalAmount}</p>
                    </div>
                    <button
                      onClick={() => handleDownloadBill(order)}
                      className="btn btn-outline btn-sm flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download Bill
                    </button>
                    <button
                      onClick={() => setSelectedOrder(selectedOrder?._id === order._id ? null : order)}
                      className="btn btn-outline btn-sm flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      {selectedOrder?._id === order._id ? 'Hide' : 'View'} Details
                    </button>
                  </div>
                </div>

                {selectedOrder?._id === order._id && (
                  <div className="border-t border-gray-200 pt-6 mt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Order Items */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Order Items</h4>
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                              <div>
                                <p className="font-medium text-gray-900">{item.name}</p>
                                <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                              </div>
                              <p className="font-semibold text-gray-900">₹{item.price * item.quantity}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Details */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Order Details</h4>
                        <div className="space-y-3">
                          <div>
                            <p className="text-sm text-gray-600">Order Number</p>
                            <p className="font-medium text-gray-900">{order.orderNumber}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Order Type</p>
                            <p className="font-medium text-gray-900 capitalize">{order.orderType.replace('-', ' ')}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Payment Status</p>
                            <p className="font-medium text-gray-900 capitalize">{order.paymentStatus}</p>
                          </div>
                          {order.deliveryAddress && (
                            <div>
                              <p className="text-sm text-gray-600">Delivery Address</p>
                              <p className="font-medium text-gray-900">
                                {order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                              </p>
                            </div>
                          )}
                          {order.estimatedDeliveryTime && (
                            <div>
                              <p className="text-sm text-gray-600">Estimated Delivery</p>
                              <p className="font-medium text-gray-900">{formatDate(order.estimatedDeliveryTime)}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Order Timeline */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-900 mb-3">Order Timeline</h4>
                      <div className="flex items-center space-x-4 overflow-x-auto pb-2">
                        {[
                          { status: 'pending', label: 'Order Placed' },
                          { status: 'confirmed', label: 'Confirmed' },
                          { status: 'preparing', label: 'Preparing' },
                          { status: 'ready', label: 'Ready' },
                          { status: 'out-for-delivery', label: 'Out for Delivery' },
                          { status: 'delivered', label: 'Delivered' }
                        ].map((step, index) => {
                          const currentStepIndex = ['pending', 'confirmed', 'preparing', 'ready', 'out-for-delivery', 'delivered'].indexOf(order.status)
                          const isActive = index <= currentStepIndex
                          const isCompleted = index < currentStepIndex
                          
                          return (
                            <div key={step.status} className="flex items-center">
                              <div className="flex flex-col items-center min-w-[80px]">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  isActive ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-400'
                                }`}>
                                  {isCompleted ? (
                                    <CheckCircle className="w-4 h-4" />
                                  ) : (
                                    <span className="text-xs">{index + 1}</span>
                                  )}
                                </div>
                                <p className={`text-xs mt-1 text-center ${
                                  isActive ? 'text-gray-900 font-medium' : 'text-gray-400'
                                }`}>
                                  {step.label}
                                </p>
                              </div>
                              {index < 5 && (
                                <div className={`h-0.5 w-8 ${
                                  isActive ? 'bg-primary-600' : 'bg-gray-200'
                                }`} />
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrdersPage
