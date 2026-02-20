import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Truck, 
  ChefHat, 
  ArrowLeft,
  Download,
  MapPin,
  Phone,
  Mail,
  IndianRupee
} from 'lucide-react'

interface OrderDetail {
  _id: string
  orderNumber: string
  items: Array<{
    _id: string
    name: string
    quantity: number
    price: number
    image?: string
    description?: string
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
    phone?: string
  }
  customerInfo: {
    name: string
    email: string
    phone: string
  }
  createdAt: string
  estimatedDeliveryTime?: string
  actualDeliveryTime?: string
  paymentStatus: 'pending' | 'paid' | 'refunded'
  paymentMethod: 'cash' | 'card' | 'upi' | 'wallet'
  specialInstructions?: string
  orderTimeline: Array<{
    status: string
    timestamp: string
    note?: string
  }>
}

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockOrder: OrderDetail = {
      _id: id || '1',
      orderNumber: 'ORD-2024-001',
      items: [
        {
          _id: '1',
          name: 'Masala Dosa',
          quantity: 2,
          price: 80,
          description: 'Crispy rice crepe filled with spiced potato filling'
        },
        {
          _id: '2',
          name: 'Plain Idly',
          quantity: 1,
          price: 50,
          description: 'Steamed rice cakes, soft and fluffy'
        },
        {
          _id: '3',
          name: 'Filter Coffee',
          quantity: 2,
          price: 30,
          description: 'Traditional South Indian filter coffee'
        }
      ],
      totalAmount: 270,
      subtotal: 240,
      tax: 12,
      deliveryFee: 18,
      status: 'preparing',
      orderType: 'delivery',
      deliveryAddress: {
        street: '123 Main Street, Apartment 4B',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560001',
        phone: '9876543210'
      },
      customerInfo: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210'
      },
      createdAt: '2024-01-15T10:30:00Z',
      estimatedDeliveryTime: '2024-01-15T11:30:00Z',
      paymentStatus: 'paid',
      paymentMethod: 'upi',
      specialInstructions: 'Please add extra chutney and make it less spicy',
      orderTimeline: [
        {
          status: 'pending',
          timestamp: '2024-01-15T10:30:00Z',
          note: 'Order placed successfully'
        },
        {
          status: 'confirmed',
          timestamp: '2024-01-15T10:35:00Z',
          note: 'Order confirmed by restaurant'
        },
        {
          status: 'preparing',
          timestamp: '2024-01-15T10:45:00Z',
          note: 'Order is being prepared'
        }
      ]
    }

    setTimeout(() => {
      setOrder(mockOrder)
      setLoading(false)
    }, 1000)
  }, [id])

  const getStatusIcon = (status: OrderDetail['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-6 h-6 text-gray-500" />
      case 'confirmed':
        return <CheckCircle className="w-6 h-6 text-blue-500" />
      case 'preparing':
        return <ChefHat className="w-6 h-6 text-orange-500" />
      case 'ready':
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case 'out-for-delivery':
        return <Truck className="w-6 h-6 text-purple-500" />
      case 'delivered':
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case 'cancelled':
        return <XCircle className="w-6 h-6 text-red-500" />
      default:
        return <Clock className="w-6 h-6 text-gray-500" />
    }
  }

  const getStatusText = (status: OrderDetail['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending'
      case 'confirmed':
        return 'Confirmed'
      case 'preparing':
        return 'Preparing'
      case 'ready':
        return 'Ready for Pickup'
      case 'out-for-delivery':
        return 'Out for Delivery'
      case 'delivered':
        return 'Delivered'
      case 'cancelled':
        return 'Cancelled'
      default:
        return status
    }
  }

  const getStatusColor = (status: OrderDetail['status']) => {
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
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleDownloadBill = () => {
    // In a real app, this would download the PDF bill
    alert('Downloading bill... (This would download the actual PDF bill)')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please login to view order details.</p>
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

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Not Found</h2>
          <p className="text-gray-600 mb-6">The order you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/orders')} className="btn btn-primary">
            Back to Orders
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/orders')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Orders
          </button>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{order.orderNumber}</h1>
              <p className="text-gray-600 mt-1">Placed on {formatDate(order.createdAt)}</p>
            </div>
            
            <div className="mt-4 sm:mt-0 flex items-center gap-4">
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                <span className="flex items-center gap-2">
                  {getStatusIcon(order.status)}
                  {getStatusText(order.status)}
                </span>
              </span>
              
              <button
                onClick={handleDownloadBill}
                className="btn btn-outline flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Bill
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item._id} className="flex items-start gap-4 py-4 border-b border-gray-100 last:border-b-0">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      {/* Item image placeholder */}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      {item.description && (
                        <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                        <span className="font-semibold text-gray-900">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Timeline</h2>
              <div className="space-y-4">
                {order.orderTimeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        index === order.orderTimeline.length - 1 ? 'bg-primary-600 text-white' : 'bg-green-500 text-white'
                      }`}>
                        {index === order.orderTimeline.length - 1 ? (
                          <Clock className="w-5 h-5" />
                        ) : (
                          <CheckCircle className="w-5 h-5" />
                        )}
                      </div>
                      {index < order.orderTimeline.length - 1 && (
                        <div className="w-0.5 h-16 bg-gray-300 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-gray-900 capitalize">{event.status.replace('-', ' ')}</h3>
                        <span className="text-sm text-gray-600">{formatTime(event.timestamp)}</span>
                      </div>
                      {event.note && (
                        <p className="text-sm text-gray-600 mt-1">{event.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Instructions */}
            {order.specialInstructions && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Special Instructions</h2>
                <p className="text-gray-700">{order.specialInstructions}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{order.subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (5% GST)</span>
                  <span>₹{order.tax}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>₹{order.deliveryFee}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-gray-900 pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-primary-600">₹{order.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Delivery Information */}
            {order.orderType === 'delivery' && order.deliveryAddress && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Information</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Delivery Address</p>
                      <p className="text-gray-900">
                        {order.deliveryAddress.street}<br />
                        {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}
                      </p>
                    </div>
                  </div>
                  {order.deliveryAddress.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Contact Number</p>
                        <p className="text-gray-900">{order.deliveryAddress.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Customer Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Customer Information</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-gray-900">{order.customerInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="text-gray-900">{order.customerInfo.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Information</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-medium text-gray-900 capitalize">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Status</span>
                  <span className={`font-medium capitalize ${
                    order.paymentStatus === 'paid' ? 'text-green-600' : 
                    order.paymentStatus === 'pending' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {order.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage
