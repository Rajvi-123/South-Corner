import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { 
  Users, 
  ShoppingCart, 
  IndianRupee, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Package,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  DollarSign,
  Utensils,
  Timer
} from 'lucide-react'

interface DashboardStats {
  totalOrders: number
  totalRevenue: number
  totalUsers: number
  activeOrders: number
  todayOrders: number
  todayRevenue: number
  averageOrderValue: number
  pendingOrders: number
}

interface RecentOrder {
  _id: string
  orderNumber: string
  customerName: string
  totalAmount: number
  status: string
  createdAt: string
  orderType: string
}

interface TopMenuItem {
  name: string
  quantity: number
  revenue: number
  category: string
}

const AdminDashboard: React.FC = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    totalOrders: 0,
    totalRevenue: 0,
    totalUsers: 0,
    activeOrders: 0,
    todayOrders: 0,
    todayRevenue: 0,
    averageOrderValue: 0,
    pendingOrders: 0
  })
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [topMenuItems, setTopMenuItems] = useState<TopMenuItem[]>([])
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockStats: DashboardStats = {
      totalOrders: 1247,
      totalRevenue: 284650,
      totalUsers: 892,
      activeOrders: 23,
      todayOrders: 45,
      todayRevenue: 8750,
      averageOrderValue: 228,
      pendingOrders: 8
    }

    const mockRecentOrders: RecentOrder[] = [
      {
        _id: '1',
        orderNumber: 'ORD-2024-001',
        customerName: 'John Doe',
        totalAmount: 270,
        status: 'preparing',
        createdAt: '2024-01-15T10:30:00Z',
        orderType: 'delivery'
      },
      {
        _id: '2',
        orderNumber: 'ORD-2024-002',
        customerName: 'Jane Smith',
        totalAmount: 175,
        status: 'confirmed',
        createdAt: '2024-01-15T11:15:00Z',
        orderType: 'takeaway'
      },
      {
        _id: '3',
        orderNumber: 'ORD-2024-003',
        customerName: 'Mike Johnson',
        totalAmount: 320,
        status: 'out-for-delivery',
        createdAt: '2024-01-15T09:45:00Z',
        orderType: 'delivery'
      },
      {
        _id: '4',
        orderNumber: 'ORD-2024-004',
        customerName: 'Sarah Wilson',
        totalAmount: 150,
        status: 'delivered',
        createdAt: '2024-01-15T08:30:00Z',
        orderType: 'dine-in'
      },
      {
        _id: '5',
        orderNumber: 'ORD-2024-005',
        customerName: 'David Brown',
        totalAmount: 195,
        status: 'pending',
        createdAt: '2024-01-15T12:00:00Z',
        orderType: 'delivery'
      }
    ]

    const mockTopMenuItems: TopMenuItem[] = [
      {
        name: 'Masala Dosa',
        quantity: 342,
        revenue: 27360,
        category: 'dosa'
      },
      {
        name: 'South Indian Thali',
        quantity: 289,
        revenue: 43350,
        category: 'meals'
      },
      {
        name: 'Plain Idly',
        quantity: 267,
        revenue: 13350,
        category: 'idly'
      },
      {
        name: 'Filter Coffee',
        quantity: 245,
        revenue: 7350,
        category: 'beverages'
      },
      {
        name: 'Onion Uttapam',
        quantity: 198,
        revenue: 16830,
        category: 'uttapam'
      }
    ]

    setTimeout(() => {
      setStats(mockStats)
      setRecentOrders(mockRecentOrders)
      setTopMenuItems(mockTopMenuItems)
      setLoading(false)
    }, 1000)
  }, [])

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
      case 'cancelled':
        return 'bg-red-100 text-red-800'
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

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Access denied. Admin privileges required.</p>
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
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.name}! Here's your restaurant overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalOrders.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +12% from last month
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(stats.totalRevenue)}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +8% from last month
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <IndianRupee className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalUsers.toLocaleString()}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +15% from last month
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Orders</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.activeOrders}</p>
                <p className="text-sm text-orange-600 mt-2 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {stats.pendingOrders} pending
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <Activity className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Today's Orders</p>
                <p className="text-3xl font-bold mt-2">{stats.todayOrders}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Today's Revenue</p>
                <p className="text-3xl font-bold mt-2">{formatCurrency(stats.todayRevenue)}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-200" />
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Avg Order Value</p>
                <p className="text-3xl font-bold mt-2">{formatCurrency(stats.averageOrderValue)}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order._id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <p className="font-medium text-gray-900">{order.orderNumber}</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOrderTypeColor(order.orderType)}`}>
                          {order.orderType}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{order.customerName} • {formatDate(order.createdAt)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatCurrency(order.totalAmount)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Menu Items */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Top Menu Items</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {topMenuItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.quantity} sold • {item.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{formatCurrency(item.revenue)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="/admin/menu" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Utensils className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">Manage Menu</p>
                <p className="text-sm text-gray-600">Add/edit items</p>
              </div>
            </a>
            
            <a href="/admin/orders" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <ShoppingCart className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">View Orders</p>
                <p className="text-sm text-gray-600">Manage orders</p>
              </div>
            </a>
            
            <a href="/admin/users" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Users className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">Manage Users</p>
                <p className="text-sm text-gray-600">User accounts</p>
              </div>
            </a>
            
            <a href="/admin/bills" className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <IndianRupee className="w-5 h-5 text-primary-600" />
              <div>
                <p className="font-medium text-gray-900">View Bills</p>
                <p className="text-sm text-gray-600">Billing history</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
