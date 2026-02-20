import React from 'react'
import { Link } from 'react-router-dom'
import { ChefHat, Clock, Star, ArrowRight } from 'lucide-react'

const HomePage: React.FC = () => {
  const categories = [
    { 
      name: 'dosa', 
      label: 'Dosa', 
      color: 'from-orange-400 to-orange-600',
      image: 'https://i.pinimg.com/736x/54/66/f6/5466f674a43a1831153f2a3486714353.jpg',
      desc: 'Crispy rice crepes'
    },
    { 
      name: 'idly', 
      label: 'Idly', 
      color: 'from-blue-400 to-blue-600',
      image: 'https://i.pinimg.com/1200x/13/4f/84/134f846ac7b84d106ae2a50e486cee2a.jpg',
      desc: 'Soft steamed cakes'
    },
    { 
      name: 'uttapam', 
      label: 'Uttapam', 
      color: 'from-green-400 to-green-600',
      image: 'https://i.pinimg.com/736x/91/42/42/91424251c5fd9968e5e4ecaf57b2e2f7.jpg',
      desc: 'Savory pancakes'
    },
    { 
      name: 'vada', 
      label: 'Vada', 
      color: 'from-yellow-400 to-yellow-600',
      image: 'https://i.pinimg.com/736x/cb/5e/7c/cb5e7c794c2ffc0cfbbe16c8b6e69f00.jpg',
      desc: 'Crispy fritters'
    },
    { 
      name: 'meals', 
      label: 'Meals', 
      color: 'from-purple-400 to-purple-600',
      image: 'https://i.pinimg.com/736x/41/32/bd/4132bd2e7b8eecb0e3f3f6f5a2d98a8f.jpg',
      desc: 'Complete thali'
    },
    { 
      name: 'beverages', 
      label: 'Beverages', 
      color: 'from-cyan-400 to-cyan-600',
      image: 'https://i.pinimg.com/1200x/53/42/17/5342179f61c16fab2efdb78e9f04597e.jpg',
      desc: 'Drinks & coffee'
    },
  ]

  const features = [
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: 'Authentic Recipes',
      description: 'Traditional South Indian recipes passed down through generations'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Quick Service',
      description: 'Fresh food prepared and served quickly'
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'Quality Ingredients',
      description: 'Only the freshest and highest quality ingredients used'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Authentic South Indian Cuisine
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Experience the true taste of South India with our delicious dosas, idlis, and more
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/menu"
                className="btn btn-lg bg-white text-primary-600 hover:bg-gray-100"
              >
                View Menu
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/register"
                className="btn btn-lg border-2 border-white text-white hover:bg-white hover:text-primary-600"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Our Categories
            </h2>
            <p className="text-lg text-gray-600">
              From crispy dosas to soft idlis, we have it all
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/menu?category=${category.name}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Background Image */}
                <div className="aspect-[4/5] relative">
                  <img
                    src={category.image}
                    alt={category.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-70 group-hover:opacity-80 transition-opacity`}></div>
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{category.label}</h3>
                    <p className="text-sm text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{category.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600">
              We bring you the best South Indian dining experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-primary-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Order?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Browse our menu and place your order now for a delicious South Indian meal
          </p>
          <Link
            to="/menu"
            className="btn btn-lg bg-white text-primary-600 hover:bg-gray-100"
          >
            Order Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
