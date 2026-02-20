import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { 
  Search, 
  Filter, 
  Eye, 
  Clock, 
  CheckCircle, 
  ChefHat, 
  Truck,
  Timer,
  Users,
  AlertCircle,
  Utensils,
  MapPin,
  Phone,
  Calendar
} from 'lucide-react'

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
    specialInstructions?: string
  }>
  totalAmount: number
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out-for-delivery' | 'delivered' | 'cancelled'
  orderType: 'dine-in' | 'takeaway' | 'delivery'
  deliveryAddress?: {
    street: string
    city: string
    state: string
    pincode: string
  }
  createdAt: string
  estimatedPreparationTime?: number
  actualPreparationTime?: number
  specialInstructions?: string
  paymentStatus: 'pending' | 'paid' | 'refunded'
}

const StaffOrders: React.FC = () => {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [kitchenView, setKitchenView] = useState(false)

  const statusOptions = [
    { value: 'all', label: 'All Orders', color: 'bg-gray-100 text-gray-800' },
    { value: 'pending', label: 'Pending', color: 'bg-gray-100 text-gray-800' },
    { value: 'confirmed', label: 'Confirmed', color: 'bg-blue-100 text-blue-800' },
    { value: 'preparing', label: 'Preparing', color: 'bg-orange-100 text-orange-800' },
    { value: 'ready', label: 'Ready', color: 'bg-green-100 text-green-800' },
    { value: 'out-for-delivery', label: 'Out for Delivery', color: 'bg-purple-100 text-purple-800' },
    { value: 'delivered', label: 'Delivered', color: 'bg-green-100 text-green-800' }
  ]

  // Mock data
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
          { name: 'Masala Dosa', quantity: 2, price: 80, specialInstructions: 'Extra crispy' },
          { name: 'Plain Idly', quantity: 1, price: 50 },
          { name: 'Filter Coffee', quantity: 2, price: 30 }
        ],
        totalAmount: 270,
        status: 'preparing',
        orderType: 'delivery',
        deliveryAddress: {
          street: '123 Main St, Apt 4B',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560001'
        },
        createdAt: '2024-01-15T10:30:00Z',
        estimatedPreparationTime: 20,
        actualPreparationTime: 15,
        specialInstructions: 'Please add extra chutney and make it less spicy',
        paymentStatus: 'paid'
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
        status: 'confirmed',
        orderType: 'takeaway',
        createdAt: '2024-01-15T11:15:00Z',
        estimatedPreparationTime: 25,
        specialInstructions: 'No onions please',
        paymentStatus: 'paid'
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
        status: 'ready',
        orderType: 'dine-in',
        createdAt: '2024-01-15T09:45:00Z',
        estimatedPreparationTime: 15,
        actualPreparationTime: 12,
        specialInstructions: 'Extra hot',
        paymentStatus: 'paid'
      },
      {
        _id: '4',
        orderNumber: 'ORD-2024-004',
        customerInfo: {
          name: 'Sarah Wilson',
          email: 'sarah@example.com',
          phone: '9876543213'
        },
        items: [
          { name: 'Plain Dosa', quantity: 2, price: 60 },
          { name: 'Rava Idly', quantity: 1, price: 70 }
        ],
        totalAmount: 190,
        status: 'pending',
        orderType: 'delivery',
        deliveryAddress: {
          street: '456 Oak Avenue',
          city: 'Bangalore',
          state: 'Karnataka',
          pincode: '560002'
        },
        createdAt: '2024-01-15T12:00:00Z',
        estimatedPreparationTime: 18,
        specialInstructions: 'Pack separately',
        paymentStatus: 'pending'
      }
    ]

    setTimeout(() => {
      setOrders(mockOrders)
      setFilteredOrders(mockOrders)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = orders

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status === statusFilter)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerInfo.phone.includes(searchTerm) ||
        order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    setFilteredOrders(filtered)
  }, [orders, statusFilter, searchTerm])

  const handleStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order =>
      order._id === orderId ? { ...order, status: newStatus } : order
    ))
  }

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5" />
      case 'confirmed':
        return <CheckCircle className="w-5 h-5" />
      case 'preparing':
        return <ChefHat className="w-5 h-5" />
      case 'ready':
        return <CheckCircle className="w-5 h-5" />
      case 'out-for-delivery':
        return <Truck className="w-5 h-5" />
      case 'delivered':
        return <CheckCircle className="w-5 h-5" />
      default:
        return <Clock className="w-5 h-5" />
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
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getOrderTypeColor = (type: Order['orderType']) => {
    switch (type) {
      case 'dine-in':
        return 'bg-blue-50 text-blue-700'
      case 'takeaway':
        return 'bg-green-50 text-green-700'
      case 'delivery':
        return 'bg-purple-50 text-purple-700'
      default:
        return 'bg-gray-50 text-gray-700'
    }
  }

  const getPriorityColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'border-red-200 bg-red-50'
      case 'confirmed':
        return 'border-blue-200 bg-blue-50'
      case 'preparing':
        return 'border-orange-200 bg-orange-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const getActiveOrders = () => {
    return orders.filter(order => 
      ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
    )
  }

  if (!user || (user.role !== 'staff' && user.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Access denied. Staff privileges required.</p>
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

  const activeOrders = getActiveOrders()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>
              <p className="text-gray-600 mt-2">Manage and update order status</p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center gap-2">
              <button
                onClick={() => setKitchenView(!kitchenView)}
                className={`btn ${kitchenView ? 'btn-primary' : 'btn-outline'} flex items-center gap-2`}
              >
                <Utensils className="w-4 h-4" />
                {kitchenView ? 'List View' : 'Kitchen View'}
              </button>
            </div>
          </div>
        </div>

        {/* Active Orders Alert */}
        {activeOrders.length > 0 && (
          <div className="mb-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600" />
              <div>
                <p className="font-medium text-orange-800">
                  {activeOrders.length} active order{activeOrders.length === 1 ? '' : 's'}
                </p>
                <p className="text-sm text-orange-600">
                  {activeOrders.filter(o => o.status === 'pending').length} pending, 
                  {activeOrders.filter(o => o.status === 'preparing').length} preparing, 
                  {activeOrders.filter(o => o.status === 'ready').length} ready
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by order number, customer name, phone, or item..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="flex gap-2 flex-wrap">
              {statusOptions.map((status) => (
                <button
                  key={status.value}
                  onClick={() => setStatusFilter(status.value)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    statusFilter === status.value
                      ? status.color
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Kitchen View */}
        {kitchenView ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOrders
              .filter(order => ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status))
              .map((order) => (
                <div key={order._id} className={`bg-white rounded-lg shadow-sm p-6 border-2 ${getPriorityColor(order.status)}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900">{order.orderNumber}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Customer: {order.customerInfo.name}</p>
                    <p className="text-sm text-gray-600 mb-1">Type: {order.orderType}</p>
                    <p className="text-sm text-gray-600">Time: {getTimeAgo(order.createdAt)}</p>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Items:</h4>
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <div key={index} className="text-sm text-gray-700">
                          {item.quantity}x {item.name}
                          {item.specialInstructions && (
                            <span className="text-xs text-orange-600 block ml-2">
                              Note: {item.specialInstructions}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {order.specialInstructions && (
                    <div className="mb-4 p-2 bg-yellow-50 rounded text-sm text-yellow-800">
                      <p className="font-medium">Special Instructions:</p>
                      <p>{order.specialInstructions}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <span className="font-bold text-lg text-gray-900">{formatCurrency(order.totalAmount)}</span>
                    <span className="text-sm text-gray-600">
                      Est: {order.estimatedPreparationTime} min
                    </span>
                  </div>

                  <div className="flex gap-2">
                    {order.status === 'pending' && (
                      <button
                        onClick={() => handleStatusUpdate(order._id, 'confirmed')}
                        className="flex-1 btn btn-primary btn-sm"
                      >
                        Start Order
                      </button>
                    )}
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => handleStatusUpdate(order._id, 'preparing')}
                        className="flex-1 btn btn-primary btn-sm"
                      >
                        Start Preparing
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => handleStatusUpdate(order._id, 'ready')}
                        className="flex-1 btn btn-success btn-sm"
                      >
                        Mark Ready
                      </button>
                    )}
                    {order.status === 'ready' && order.orderType === 'delivery' && (
                      <button
                        onClick={() => handleStatusUpdate(order._id, 'out-for-delivery')}
                        className="flex-1 btn btn-primary btn-sm"
                      >
                        Out for Delivery
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="btn btn-outline btn-sm"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          /* List View */
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Order Info
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Items
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredOrders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{order.orderNumber}</div>
                          <div className="text-sm text-gray-500">{formatDate(order.createdAt)}</div>
                          <div className="mt-1">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOrderTypeColor(order.orderType)}`}>
                              {order.orderType}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div className="flex items-center gap-1">
                            <Users className="w-3 h-3 text-gray-400" />
                            {order.customerInfo.name}
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-gray-400" />
                            {order.customerInfo.phone}
                          </div>
                          {order.deliveryAddress && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              <span className="text-xs">
                                {order.deliveryAddress.city}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">
                          <p>{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</p>
                          <div className="text-xs text-gray-500">
                            {order.items.map(item => `${item.name} (${item.quantity})`).join(', ')}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {formatCurrency(order.totalAmount)}
                        </div>
                        <div className="text-xs text-gray-500">
                          Est: {order.estimatedPreparationTime} min
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="text-primary-600 hover:text-primary-900"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          
                          {/* Status Update Buttons */}
                          {order.status === 'pending' && (
                            <button
                              onClick={() => handleStatusUpdate(order._id, 'confirmed')}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {order.status === 'confirmed' && (
                            <button
                              onClick={() => handleStatusUpdate(order._id, 'preparing')}
                              className="text-orange-600 hover:text-orange-900"
                            >
                              <ChefHat className="w-4 h-4" />
                            </button>
                          )}
                          {order.status === 'preparing' && (
                            <button
                              onClick={() => handleStatusUpdate(order._id, 'ready')}
                              className="text-green-600 hover:text-green-900"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {order.status === 'ready' && order.orderType === 'delivery' && (
                            <button
                              onClick={() => handleStatusUpdate(order._id, 'out-for-delivery')}
                              className="text-purple-600 hover:text-purple-900"
                            >
                              <Truck className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all'
                ? 'Try adjusting your filters or search terms'
                : 'No orders have been placed yet'
              }
            </p>
          </div>
        )}

        {/* Order Details Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Order Details</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <CheckCircle className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Order Info */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Order Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order Number:</span>
                      <span className="font-medium">{selectedOrder.orderNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order Type:</span>
                      <span className="font-medium capitalize">{selectedOrder.orderType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status:</span>
                      <span className={`font-medium capitalize ${
                        selectedOrder.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {selectedOrder.paymentStatus}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Amount:</span>
                      <span className="font-medium">{formatCurrency(selectedOrder.totalAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Est. Prep Time:</span>
                      <span className="font-medium">{selectedOrder.estimatedPreparationTime} min</span>
                    </div>
                  </div>
                </div>

                {/* Customer Info */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Customer Information</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-medium">{selectedOrder.customerInfo.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium">{selectedOrder.customerInfo.phone}</p>
                    </div>
                    {selectedOrder.deliveryAddress && (
                      <div>
                        <p className="text-sm text-gray-600">Delivery Address</p>
                        <p className="text-sm">
                          {selectedOrder.deliveryAddress.street}<br />
                          {selectedOrder.deliveryAddress.city}, {selectedOrder.deliveryAddress.state} - {selectedOrder.deliveryAddress.pincode}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        {item.specialInstructions && (
                          <p className="text-xs text-orange-600 mt-1">
                            Note: {item.specialInstructions}
                          </p>
                        )}
                      </div>
                      <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Instructions */}
              {selectedOrder.specialInstructions && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Special Instructions</h3>
                  <p className="text-gray-700">{selectedOrder.specialInstructions}</p>
                </div>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="btn btn-outline"
                >
                  Close
                </button>
                {selectedOrder.status === 'pending' && (
                  <button
                    onClick={() => {
                      handleStatusUpdate(selectedOrder._id, 'confirmed')
                      setSelectedOrder(null)
                    }}
                    className="btn btn-primary"
                  >
                    Confirm Order
                  </button>
                )}
                {selectedOrder.status === 'confirmed' && (
                  <button
                    onClick={() => {
                      handleStatusUpdate(selectedOrder._id, 'preparing')
                      setSelectedOrder(null)
                    }}
                    className="btn btn-primary"
                  >
                    Start Preparing
                  </button>
                )}
                {selectedOrder.status === 'preparing' && (
                  <button
                    onClick={() => {
                      handleStatusUpdate(selectedOrder._id, 'ready')
                      setSelectedOrder(null)
                    }}
                    className="btn btn-success"
                  >
                    Mark as Ready
                  </button>
                )}
                {selectedOrder.status === 'ready' && selectedOrder.orderType === 'delivery' && (
                  <button
                    onClick={() => {
                      handleStatusUpdate(selectedOrder._id, 'out-for-delivery')
                      setSelectedOrder(null)
                    }}
                    className="btn btn-primary"
                  >
                    Out for Delivery
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StaffOrders
