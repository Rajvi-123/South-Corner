import React, { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter,
  Eye,
  Star,
  Clock,
  ChefHat,
  Utensils,
  Coffee,
  Cookie
} from 'lucide-react'

interface MenuItem {
  _id: string
  name: string
  description: string
  category: string
  price: number
  isVegetarian: boolean
  spiceLevel: 'mild' | 'medium' | 'hot'
  preparationTime: number
  isAvailable: boolean
  ingredients: string[]
  nutritionalInfo: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  rating: number
  reviewCount: number
  image?: string
  createdAt: string
}

const AdminMenu: React.FC = () => {
  const { user } = useAuth()
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

  const categories = [
    { value: 'all', label: 'All Categories', icon: Utensils },
    { value: 'dosa', label: 'Dosa', icon: Utensils },
    { value: 'idly', label: 'Idly', icon: Cookie },
    { value: 'uttapam', label: 'Uttapam', icon: Utensils },
    { value: 'vada', label: 'Vada', icon: ChefHat },
    { value: 'meals', label: 'Meals', icon: Utensils },
    { value: 'beverages', label: 'Beverages', icon: Coffee },
    { value: 'snacks', label: 'Snacks', icon: Cookie },
    { value: 'desserts', label: 'Desserts', icon: Cookie }
  ]

  // Mock data
  useEffect(() => {
    const mockMenuItems: MenuItem[] = [
      {
        _id: '1',
        name: 'Masala Dosa',
        description: 'Crispy rice crepe filled with spiced potato filling, served with sambar and chutney',
        category: 'dosa',
        price: 80,
        isVegetarian: true,
        spiceLevel: 'medium',
        preparationTime: 15,
        isAvailable: true,
        ingredients: ['rice', 'urad dal', 'potato', 'onion', 'spices'],
        nutritionalInfo: { calories: 250, protein: 8, carbs: 45, fat: 6 },
        rating: 4.5,
        reviewCount: 128,
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        _id: '2',
        name: 'Plain Idly',
        description: 'Steamed rice cakes, soft and fluffy, served with sambar and coconut chutney',
        category: 'idly',
        price: 50,
        isVegetarian: true,
        spiceLevel: 'mild',
        preparationTime: 10,
        isAvailable: true,
        ingredients: ['rice', 'urad dal', 'fenugreek'],
        nutritionalInfo: { calories: 120, protein: 4, carbs: 25, fat: 1 },
        rating: 4.3,
        reviewCount: 89,
        createdAt: '2024-01-01T00:00:00Z'
      },
      {
        _id: '3',
        name: 'South Indian Thali',
        description: 'Complete meal with rice, sambar, rasam, poriyal, curd, and pickle',
        category: 'meals',
        price: 150,
        isVegetarian: true,
        spiceLevel: 'medium',
        preparationTime: 25,
        isAvailable: true,
        ingredients: ['rice', 'sambar', 'rasam', 'vegetables', 'curd', 'pickle'],
        nutritionalInfo: { calories: 450, protein: 15, carbs: 80, fat: 12 },
        rating: 4.7,
        reviewCount: 203,
        createdAt: '2024-01-01T00:00:00Z'
      }
    ]

    setTimeout(() => {
      setMenuItems(mockMenuItems)
      setFilteredItems(mockMenuItems)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    let filtered = menuItems

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredItems(filtered)
  }, [menuItems, selectedCategory, searchTerm])

  const handleToggleAvailability = (id: string) => {
    setMenuItems(items =>
      items.map(item =>
        item._id === id ? { ...item, isAvailable: !item.isAvailable } : item
      )
    )
  }

  const handleDeleteItem = (id: string) => {
    if (confirm('Are you sure you want to delete this menu item?')) {
      setMenuItems(items => items.filter(item => item._id !== id))
    }
  }

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item)
    setShowAddModal(true)
  }

  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'mild':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'hot':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.value === category)
    return categoryData?.icon || Utensils
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount)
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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
              <p className="text-gray-600 mt-2">Manage your restaurant menu items</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="mt-4 sm:mt-0 btn btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Menu Item
            </button>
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
                  placeholder="Search menu items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <button
                    key={category.value}
                    onClick={() => setSelectedCategory(category.value)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      selectedCategory === category.value
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const CategoryIcon = getCategoryIcon(item.category)
            return (
              <div key={item._id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                {/* Item Image */}
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <CategoryIcon className="w-16 h-16 text-gray-400" />
                </div>

                {/* Item Details */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{item.rating}</span>
                      <span className="text-sm text-gray-400">({item.reviewCount})</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>

                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSpiceLevelColor(item.spiceLevel)}`}>
                      {item.spiceLevel}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {item.category}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {item.preparationTime}min
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-primary-600">{formatCurrency(item.price)}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.isAvailable
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleAvailability(item._id)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        item.isAvailable
                          ? 'bg-red-50 text-red-600 hover:bg-red-100'
                          : 'bg-green-50 text-green-600 hover:bg-green-100'
                      }`}
                    >
                      {item.isAvailable ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      onClick={() => handleEditItem(item)}
                      className="px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item._id)}
                      className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Utensils className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No menu items found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || selectedCategory !== 'all'
                ? 'Try adjusting your filters or search terms'
                : 'Get started by adding your first menu item'
              }
            </p>
            {!searchTerm && selectedCategory === 'all' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="btn btn-primary flex items-center gap-2 mx-auto"
              >
                <Plus className="w-5 h-5" />
                Add Menu Item
              </button>
            )}
          </div>
        )}

        {/* Add/Edit Modal (Placeholder) */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingItem(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>

              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">Menu item form would go here</p>
                <p className="text-sm text-gray-500">
                  This would include fields for name, description, price, category, ingredients, etc.
                </p>
                <button
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingItem(null)
                  }}
                  className="mt-4 btn btn-outline"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminMenu
