import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Calendar,
  IndianRupee,
  FileText,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Receipt,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react'

interface Bill {
  _id: string
  billNumber: string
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
    total: number
  }>
  subtotal: number
  tax: number
  deliveryFee: number
  totalAmount: number
  paymentStatus: 'pending' | 'paid' | 'refunded'
  paymentMethod: 'cash' | 'card' | 'upi' | 'wallet'
  status: 'generated' | 'sent' | 'viewed' | 'downloaded'
  createdAt: string
  sentAt?: string
  viewedAt?: string
  downloadedAt?: string
  pdfUrl?: string
}

const AdminBills: React.FC = () => {
  const { user } = useAuth()
  const [bills, setBills] = useState<Bill[]>([])
  const [filteredBills, setFilteredBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null)

  const statusOptions = [
    { value: 'all', label: 'All Bills' },
    { value: 'generated', label: 'Generated' },
    { value: 'sent', label: 'Sent' },
    { value: 'viewed', label: 'Viewed' },
    { value: 'downloaded', label: 'Downloaded' }
  ]

  const dateOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' }
  ]

  // Mock data
  useEffect(() => {
    const mockBills: Bill[] = [
      {
        _id: '1',
        billNumber: 'BILL-2024-001',
        orderNumber: 'ORD-2024-001',
        customerInfo: {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '9876543210'
        },
        items: [
          { name: 'Masala Dosa', quantity: 2, price: 80, total: 160 },
          { name: 'Plain Idly', quantity: 1, price: 50, total: 50 },
          { name: 'Filter Coffee', quantity: 2, price: 30, total: 60 }
        ],
        subtotal: 270,
        tax: 13.5,
        deliveryFee: 40,
        totalAmount: 323.5,
        paymentStatus: 'paid',
        paymentMethod: 'upi',
        status: 'sent',
        createdAt: '2024-01-15T10:35:00Z',
        sentAt: '2024-01-15T10:40:00Z',
        viewedAt: '2024-01-15T11:00:00Z'
      },
      {
        _id: '2',
        billNumber: 'BILL-2024-002',
        orderNumber: 'ORD-2024-002',
        customerInfo: {
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '9876543211'
        },
        items: [
          { name: 'South Indian Thali', quantity: 1, price: 150, total: 150 },
          { name: 'Masala Tea', quantity: 1, price: 25, total: 25 }
        ],
        subtotal: 175,
        tax: 8.75,
        deliveryFee: 0,
        totalAmount: 183.75,
        paymentStatus: 'paid',
        paymentMethod: 'card',
        status: 'downloaded',
        createdAt: '2024-01-15T11:20:00Z',
        sentAt: '2024-01-15T11:25:00Z',
        downloadedAt: '2024-01-15T11:30:00Z'
      },
      {
        _id: '3',
        billNumber: 'BILL-2024-003',
        orderNumber: 'ORD-2024-003',
        customerInfo: {
          name: 'Mike Johnson',
          email: 'mike@example.com',
          phone: '9876543212'
        },
        items: [
          { name: 'Onion Uttapam', quantity: 1, price: 85, total: 85 },
          { name: 'Medu Vada', quantity: 1, price: 40, total: 40 }
        ],
        subtotal: 125,
        tax: 6.25,
        deliveryFee: 40,
        totalAmount: 171.25,
        paymentStatus: 'paid',
        paymentMethod: 'cash',
        status: 'generated',
        createdAt: '2024-01-15T12:00:00Z'
      }
    ]

    setTimeout(() => {
      setBills(mockBills)
      setFilteredBills(mockBills)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = bills

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(bill => bill.status === statusFilter)
    }

    // Filter by date
    if (dateFilter !== 'all') {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      
      filtered = filtered.filter(bill => {
        const billDate = new Date(bill.createdAt)
        
        switch (dateFilter) {
          case 'today':
            return billDate >= today
          case 'yesterday':
            const yesterday = new Date(today)
            yesterday.setDate(yesterday.getDate() - 1)
            return billDate >= yesterday && billDate < today
          case 'week':
            const weekAgo = new Date(today)
            weekAgo.setDate(weekAgo.getDate() - 7)
            return billDate >= weekAgo
          case 'month':
            const monthAgo = new Date(today)
            monthAgo.setMonth(monthAgo.getMonth() - 1)
            return billDate >= monthAgo
          default:
            return true
        }
      })
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(bill =>
        bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.customerInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.customerInfo.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bill.customerInfo.phone.includes(searchTerm)
      )
    }

    setFilteredBills(filtered)
  }, [bills, statusFilter, dateFilter, searchTerm])

  const handleDownloadBill = (billId: string) => {
    const bill = bills.find(b => b._id === billId)
    if (!bill) return
    
    // Generate and download actual PDF bill
    generatePDFBill(bill)
  }

  const generatePDFBill = (bill: Bill) => {
    // Create bill content as HTML
    const billContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Bill - ${bill.billNumber}</title>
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
          <p>Bill Number: ${bill.billNumber}</p>
          <p>Order Number: ${bill.orderNumber}</p>
          <p>Date: ${new Date(bill.createdAt).toLocaleDateString()}</p>
        </div>
        
        <div class="bill-info">
          <h3>Customer Information</h3>
          <p>Name: ${bill.customerInfo.name}</p>
          <p>Email: ${bill.customerInfo.email}</p>
          <p>Phone: ${bill.customerInfo.phone}</p>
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
              ${bill.items.map(item => `
                <tr>
                  <td>${item.name}</td>
                  <td>${item.quantity}</td>
                  <td>₹${item.price.toFixed(2)}</td>
                  <td>₹${item.total.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        
        <div class="total-section">
          <h3>Payment Summary</h3>
          <p>Subtotal: ₹${bill.subtotal.toFixed(2)}</p>
          <p>Tax (5% GST): ₹${bill.tax.toFixed(2)}</p>
          ${bill.deliveryFee > 0 ? `<p>Delivery Fee: ₹${bill.deliveryFee.toFixed(2)}</p>` : ''}
          <p><strong>Total Amount: ₹${bill.totalAmount.toFixed(2)}</strong></p>
          <p>Payment Method: ${bill.paymentMethod}</p>
          <p>Payment Status: ${bill.paymentStatus}</p>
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
    a.download = `${bill.billNumber}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  const handleSendBill = (billId: string) => {
    // In a real app, this would send the bill via email
    alert(`Sending bill ${billId} to customer...`)
    setBills(bills.map(bill =>
      bill._id === billId ? { ...bill, status: 'sent', sentAt: new Date().toISOString() } : bill
    ))
  }

  const getStatusIcon = (status: Bill['status']) => {
    switch (status) {
      case 'generated':
        return <FileText className="w-4 h-4" />
      case 'sent':
        return <Clock className="w-4 h-4" />
      case 'viewed':
        return <Eye className="w-4 h-4" />
      case 'downloaded':
        return <Download className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: Bill['status']) => {
    switch (status) {
      case 'generated':
        return 'bg-gray-100 text-gray-800'
      case 'sent':
        return 'bg-blue-100 text-blue-800'
      case 'viewed':
        return 'bg-green-100 text-green-800'
      case 'downloaded':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPaymentStatusColor = (status: Bill['paymentStatus']) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'refunded':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2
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

  // Calculate statistics
  const totalRevenue = bills.reduce((sum, bill) => sum + bill.totalAmount, 0)
  const totalTax = bills.reduce((sum, bill) => sum + bill.tax, 0)
  const paidBills = bills.filter(bill => bill.paymentStatus === 'paid').length
  const pendingBills = bills.filter(bill => bill.paymentStatus === 'pending').length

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Bill Management</h1>
              <p className="text-gray-600 mt-2">Manage and track all customer bills</p>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center gap-2">
              <button className="btn btn-outline flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export All Bills
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(totalRevenue)}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +12% from last month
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
                <p className="text-sm font-medium text-gray-600">Total Tax</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(totalTax)}</p>
                <p className="text-sm text-blue-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +8% from last month
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Receipt className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Paid Bills</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{paidBills}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  {((paidBills / bills.length) * 100).toFixed(1)}% paid
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Bills</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{pendingBills}</p>
                <p className="text-sm text-yellow-600 mt-2 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {pendingBills} awaiting payment
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <XCircle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by bill number, order number, customer name, email, or phone..."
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
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>

            {/* Date Filter */}
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {dateOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Bills Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bill Info
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Payment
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
                {filteredBills.map((bill) => (
                  <tr key={bill._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{bill.billNumber}</div>
                        <div className="text-sm text-gray-500">Order: {bill.orderNumber}</div>
                        <div className="text-sm text-gray-500">{formatDate(bill.createdAt)}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div>{bill.customerInfo.name}</div>
                        <div className="text-gray-500">{bill.customerInfo.email}</div>
                        <div className="text-gray-500">{bill.customerInfo.phone}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {formatCurrency(bill.totalAmount)}
                      </div>
                      <div className="text-sm text-gray-500">
                        Subtotal: {formatCurrency(bill.subtotal)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(bill.paymentStatus)}`}>
                          {bill.paymentStatus}
                        </span>
                        <div className="text-sm text-gray-500 capitalize">{bill.paymentMethod}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${getStatusColor(bill.status)}`}>
                          {getStatusIcon(bill.status)}
                          {bill.status}
                        </span>
                        {bill.sentAt && (
                          <div className="text-xs text-gray-500">
                            Sent: {formatDate(bill.sentAt)}
                          </div>
                        )}
                        {bill.viewedAt && (
                          <div className="text-xs text-gray-500">
                            Viewed: {formatDate(bill.viewedAt)}
                          </div>
                        )}
                        {bill.downloadedAt && (
                          <div className="text-xs text-gray-500">
                            Downloaded: {formatDate(bill.downloadedAt)}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedBill(bill)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        
                        <button
                          onClick={() => handleDownloadBill(bill._id)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        
                        {bill.status === 'generated' && (
                          <button
                            onClick={() => handleSendBill(bill._id)}
                            className="text-green-600 hover:text-green-900"
                          >
                            <CheckCircle className="w-4 h-4" />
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

        {/* Empty State */}
        {filteredBills.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <Receipt className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No bills found</h3>
            <p className="text-gray-600">
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all'
                ? 'Try adjusting your filters or search terms'
                : 'No bills have been generated yet'
              }
            </p>
          </div>
        )}

        {/* Bill Details Modal */}
        {selectedBill && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Bill Details</h2>
                <button
                  onClick={() => setSelectedBill(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Bill Info */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Bill Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bill Number:</span>
                      <span className="font-medium">{selectedBill.billNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Order Number:</span>
                      <span className="font-medium">{selectedBill.orderNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Created At:</span>
                      <span className="font-medium">{formatDate(selectedBill.createdAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium capitalize">{selectedBill.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment Status:</span>
                      <span className={`font-medium capitalize ${
                        selectedBill.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {selectedBill.paymentStatus}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Customer Info */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Customer Information</h3>
                  <div className="space-y-2">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <p className="font-medium">{selectedBill.customerInfo.name}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <p className="font-medium">{selectedBill.customerInfo.email}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Phone:</span>
                      <p className="font-medium">{selectedBill.customerInfo.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bill Items */}
              <div className="mt-6">
                <h3 className="font-semibold text-gray-900 mb-3">Bill Items</h3>
                <div className="space-y-2">
                  {selectedBill.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity} × {formatCurrency(item.price)}</p>
                      </div>
                      <p className="font-medium">{formatCurrency(item.total)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bill Summary */}
              <div className="mt-6 bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">{formatCurrency(selectedBill.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (5% GST):</span>
                    <span className="font-medium">{formatCurrency(selectedBill.tax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee:</span>
                    <span className="font-medium">{formatCurrency(selectedBill.deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
                    <span>Total Amount:</span>
                    <span className="text-primary-600">{formatCurrency(selectedBill.totalAmount)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedBill(null)}
                  className="btn btn-outline"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDownloadBill(selectedBill._id)}
                  className="btn btn-primary flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                {selectedBill.status === 'generated' && (
                  <button
                    onClick={() => handleSendBill(selectedBill._id)}
                    className="btn btn-success flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Send to Customer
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

export default AdminBills
