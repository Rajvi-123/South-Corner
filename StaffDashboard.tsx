import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { 
  ShoppingCart, 
  Clock, 
  CheckCircle, 
  ChefHat, 
  Truck, 
  TrendingUp,
  Users,
  Timer,
  AlertCircle,
  Activity,
  Utensils,
  Coffee
} from 'lucide-react'

interface DashboardStats {
  pendingOrders: number
  preparingOrders: number
  readyOrders: number
  todayOrders: number
  completedOrders: number
  averagePreparationTime: number
  todayRevenue: number
}

interface RecentOrder {
  _id: string
  orderNumber: string
  customerName: string
  items: Array<{
    name: string
    quantity: number
  }>
  totalAmount: number
  status: string
  orderType: string
  createdAt: string
  preparationTime?: number
}

const StaffDashboard: React.FC = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    pendingOrders: 0,
    preparingOrders: 0,
    readyOrders: 0,
    todayOrders: 0,
    completedOrders: 0,
    averagePreparationTime: 0,
    todayRevenue: 0
  })
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [loading, setLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockStats: DashboardStats = {
      pendingOrders: 8,
      preparingOrders: 5,
      readyOrders: 3,
      todayOrders: 45,
      completedOrders: 32,
      averagePreparationTime: 18,
      todayRevenue: 8750
    }

    const mockRecentOrders: RecentOrder[] = [
      {
        _id: '1',
        orderNumber: 'ORD-2024-001',
        customerName: 'John Doe',
        items: [
          { name: 'Masala Dosa', quantity: 2 },
          { name: 'Plain Idly', quantity: 1 }
        ],
        totalAmount: 210,
        status: 'pending',
        orderType: 'delivery',
        createdAt: '2024-01-15T10:30:00Z'
      },
      {
        _id: '2',
        orderNumber: 'ORD-2024-002',
        customerName: 'Jane Smith',
        items: [
          { name: 'South Indian Thali', quantity: 1 }
        ],
        totalAmount: 150,
        status: 'preparing',
        orderType: 'takeaway',
        createdAt: '2024-01-15T11:15:00Z',
        preparationTime: 12
      },
      {
        _id: '3',
        orderNumber: 'ORD-2024-003',
        customerName: 'Mike Johnson',
        items: [
          { name: 'Onion Uttapam', quantity: 1 }
        ],
        totalAmount: 85,
        status: 'ready',
        orderType: 'dine-in',
        createdAt: '2024-01-15T09:45:00Z',
        preparationTime: 15
      }
    ]

    setTimeout(() => {
      setStats(mockStats)
      setRecentOrders(mockRecentOrders)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusIcon = (status: string) => {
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
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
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

  const getOrderTypeColor = (type: string) => {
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.name}! Here's your kitchen overview.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.pendingOrders}</p>
                <p className="text-sm text-orange-600 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  Need attention
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Preparing</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.preparingOrders}</p>
                <p className="text-sm text-blue-600 mt-2 flex items-center gap-1">
                  <ChefHat className="w-4 h-4" />
                  In progress
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <ChefHat className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ready Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.readyOrders}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Ready for pickup
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Today's Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.todayOrders}</p>
                <p className="text-sm text-purple-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {stats.completedOrders} completed
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Average Prep Time</p>
                <p className="text-3xl font-bold mt-2">{stats.averagePreparationTime} min</p>
                <p className="text-blue-200 text-sm mt-1">Per order today</p>
              </div>
              <Timer className="w-8 h-8 text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Today's Revenue</p>
                <p className="text-3xl font-bold mt-2">{formatCurrency(stats.todayRevenue)}</p>
                <p className="text-green-200 text-sm mt-1">From completed orders</p>
              </div>
              <Activity className="w-8 h-8 text-green-200" />
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
              <a href="/staff/orders" className="text-primary-600 hover:text-primary-700 font-medium">
                View All Orders →
              </a>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order._id} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-medium text-gray-900">{order.orderNumber}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(order.status)}
                          {order.status}
                        </span>
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOrderTypeColor(order.orderType)}`}>
                        {order.orderType}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{order.customerName}</p>
                    <p className="text-sm text-gray-600">
                      {order.items.map(item => `${item.name} (${item.quantity})`).join(', ')}
                    </p>
                    <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                    {order.preparationTime && (
                      <p className="text-sm text-blue-600">
                        Prep time: {order.preparationTime} min
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatCurrency(order.totalAmount)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <a href="/staff/orders" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <ShoppingCart className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">Manage Orders</p>
                <p className="text-sm text-gray-600">View and update orders</p>
              </div>
            </a>
            
            <a href="/admin/menu" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Utensils className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">View Menu</p>
                <p className="text-sm text-gray-600">Check menu items</p>
              </div>
            </a>
            
            <button className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors w-full text-left">
              <Coffee className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">Take Break</p>
                <p className="text-sm text-gray-600">Mark break time</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StaffDashboard
