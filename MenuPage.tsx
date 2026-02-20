import React, { useState, useEffect } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { menuAPI } from '../services/api'
import { useCart } from '../context/CartContext'
import { Search, Filter, Plus, Minus, ShoppingCart } from 'lucide-react'

interface MenuItem {
  _id: string
  name: string
  description: string
  category: string
  price: number
  image?: string
  imageMetadata?: {
    alt?: string
    caption?: string
    photographer?: string
  }
  isAvailable: boolean
  isVegetarian: boolean
  spiceLevel: string
  preparationTime: number
  rating: {
    average: number
    count: number
  }
}

const MenuPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || '')
  const [searchTerm, setSearchTerm] = useState<string>('')
  const { addToCart, removeFromCart, cartItems } = useCart()

  const { data: menuData, isLoading, error } = useQuery(
    ['menuItems', selectedCategory, searchTerm],
    () => menuAPI.getMenuItems({
      category: selectedCategory || undefined,
      search: searchTerm || undefined,
      isAvailable: true
    }),
    {
      select: (response) => response.data.data,
      keepPreviousData: true
    }
  )

  const { data: categoriesData } = useQuery(
    'categories',
    menuAPI.getCategories,
    {
      select: (response) => response.data.data.categories
    }
  )

  const categories = [
    'dosa', 'idly', 'uttapam', 'vada', 'meals', 'beverages', 'snacks', 'desserts'
  ]

  const handleAddToCart = (menuItem: MenuItem) => {
    addToCart({
      id: menuItem._id,
      name: menuItem.name,
      price: menuItem.price,
      image: menuItem.image
    })
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      dosa: 'bg-orange-100 text-orange-800',
      idly: 'bg-blue-100 text-blue-800',
      uttapam: 'bg-green-100 text-green-800',
      vada: 'bg-yellow-100 text-yellow-800',
      meals: 'bg-purple-100 text-purple-800',
      beverages: 'bg-cyan-100 text-cyan-800',
      snacks: 'bg-pink-100 text-pink-800',
      desserts: 'bg-red-100 text-red-800'
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  const getSpiceLevelColor = (level: string) => {
    const colors: { [key: string]: string } = {
      mild: 'text-green-600',
      medium: 'text-yellow-600',
      hot: 'text-orange-600',
      'extra-hot': 'text-red-600'
    }
    return colors[level] || 'text-gray-600'
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error loading menu. Please try again.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Menu</h1>
          <p className="text-lg text-gray-600">
            Discover our authentic South Indian dishes
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                !selectedCategory
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuData?.menuItems?.map((item: MenuItem) => (
            <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              {/* Item Image */}
              <div className="h-48 bg-gray-100 overflow-hidden relative group">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.imageMetadata?.alt || item.name}
                    title={item.imageMetadata?.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
                    <ShoppingCart className="w-16 h-16" />
                  </div>
                )}
                {/* Overlay for better visual appeal */}
                {item.image && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                )}
              </div>

              {/* Item Details */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center gap-4 mb-3 text-sm">
                  <span className={`font-medium ${getSpiceLevelColor(item.spiceLevel)}`}>
                    {item.spiceLevel}
                  </span>
                  <span className="text-gray-500">
                    {item.preparationTime} min
                  </span>
                  {item.rating.count > 0 && (
                    <span className="text-yellow-600">
                      ⭐ {item.rating.average.toFixed(1)} ({item.rating.count})
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary-600">
                    ₹{item.price}
                  </span>

                  {/* Cart Controls */}
                  <div className="flex items-center gap-2">
                    {cartItems.find(cartItem => cartItem.id === item._id) ? (
                      <>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="p-1 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-medium w-8 text-center">
                          {cartItems.find(cartItem => cartItem.id === item._id)?.quantity}
                        </span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="p-1 rounded-full bg-primary-600 text-white hover:bg-primary-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {(!menuData?.menuItems || menuData.menuItems.length === 0) && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No items found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MenuPage
