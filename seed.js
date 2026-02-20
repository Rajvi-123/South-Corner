const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');

// Sample menu items
const menuItems = [
  // Dosa varieties
  {
    name: 'Masala Dosa',
    image: 'https://i.pinimg.com/1200x/54/66/f6/5466f674a43a1831153f2a3486714353.jpg',
    imageMetadata: {
      alt: 'Crispy masala dosa with potato filling',
      caption: 'Traditional South Indian masala dosa served hot with sambar and chutney',
      photographer: 'Unsplash'
    },
    description: 'Crispy rice crepe filled with spiced potato filling, served with sambar and chutney',
    category: 'dosa',
    price: 80,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 15,
    ingredients: ['rice', 'urad dal', 'potato', 'onion', 'spices'],
    nutritionalInfo: { calories: 250, protein: 8, carbs: 45, fat: 6 }
  },
  {
    name: 'Plain Dosa',
    image: 'https://i.pinimg.com/1200x/5f/bb/52/5fbb52167cc0785ef593f444d45a10b9.jpg',
    imageMetadata: {
      alt: 'Golden crispy plain dosa',
      caption: 'Classic crispy rice crepe served with sambar and coconut chutney',
      photographer: 'Unsplash'
    },
    description: 'Classic crispy rice crepe served with sambar and coconut chutney',
    category: 'dosa',
    price: 60,
    isVegetarian: true,
    spiceLevel: 'mild',
    preparationTime: 10,
    ingredients: ['rice', 'urad dal', 'fenugreek'],
    nutritionalInfo: { calories: 180, protein: 5, carbs: 35, fat: 3 }
  },
  {
    name: 'Onion Dosa',
    image: 'https://i.pinimg.com/736x/df/5d/c2/df5dc28dcc63edd29cb00acaa9502aa6.jpg',
    imageMetadata: {
      alt: 'Crispy onion dosa',
      caption: 'Crispy dosa topped with finely chopped onions and spices',
      photographer: 'Unsplash'
    },
    description: 'Crispy dosa topped with finely chopped onions and spices',
    category: 'dosa',
    price: 90,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 15,
    ingredients: ['rice', 'urad dal', 'onion', 'green chilies', 'coriander'],
    nutritionalInfo: { calories: 220, protein: 6, carbs: 40, fat: 5 }
  },
  {
    name: 'Mysore Dosa',
    image: 'https://images.pexels.com/photos/20422133/pexels-photo-20422133.jpeg?_gl=1*1arg8qn*_ga*MTIyMjk1MzYzMi4xNzcxMjI3MDM5*_ga_8JE65Q40S6*czE3NzEyMjcwMzkkbzEkZzEkdDE3NzEyMjcwNTUkajQ0JGwwJGgw',
    imageMetadata: {
      alt: 'Spicy Mysore dosa with red chutney',
      caption: 'Spicy dosa with red chutney spread, filled with potato masala',
      photographer: 'Unsplash'
    },
    description: 'Spicy dosa with red chutney spread, filled with potato masala',
    category: 'dosa',
    price: 100,
    isVegetarian: true,
    spiceLevel: 'hot',
    preparationTime: 20,
    ingredients: ['rice', 'urad dal', 'red chilies', 'potato', 'spices'],
    nutritionalInfo: { calories: 280, protein: 9, carbs: 48, fat: 7 }
  },

  // Idly varieties
  {
    name: 'Plain Idly',
    image: 'https://i.pinimg.com/1200x/13/4f/84/134f846ac7b84d106ae2a50e486cee2a.jpg',
    imageMetadata: {
      alt: 'Soft and fluffy plain idly',
      caption: 'Traditional South Indian steamed rice cakes served with chutney',
      photographer: 'Susan Wilkinson'
    },
    description: 'Steamed rice cakes, soft and fluffy, served with sambar and chutney',
    category: 'idly',
    price: 50,
    isVegetarian: true,
    spiceLevel: 'mild',
    preparationTime: 15,
    ingredients: ['rice', 'urad dal', 'fenugreek'],
    nutritionalInfo: { calories: 120, protein: 4, carbs: 25, fat: 1 }
  },
  {
    name: 'Rava Idly',
    image: 'https://i.pinimg.com/1200x/03/91/63/039163985799f4881340e2c965af5ba7.jpg',
    imageMetadata: {
      alt: 'Soft rava idly with vegetables',
      caption: 'Savory semolina steamed cakes with vegetables and spices',
      photographer: 'Susan Wilkinson'
    },
    description: 'Soft and savory semolina steamed cakes with vegetables and spices',
    category: 'idly',
    price: 70,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 20,
    ingredients: ['semolina', 'yogurt', 'vegetables', 'mustard seeds', 'curry leaves'],
    nutritionalInfo: { calories: 180, protein: 6, carbs: 30, fat: 4 }
  },

  // Uttapam varieties
  {
    name: 'Onion Uttapam',
    image: 'https://i.pinimg.com/736x/f4/5b/ad/f45bad2a7bd0310dcab71a5e9fd08d69.jpg',
    imageMetadata: {
      alt: 'Savory onion uttapam pancake',
      caption: 'Thick pancake made with rice and urad dal, topped with onions and spices',
      photographer: 'Anil Sharma'
    },
    description: 'Thick pancake made with rice and urad dal, topped with onions and spices',
    category: 'uttapam',
    price: 85,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 15,
    ingredients: ['rice', 'urad dal', 'onion', 'tomato', 'coriander', 'green chilies'],
    nutritionalInfo: { calories: 200, protein: 7, carbs: 38, fat: 4 }
  },
  {
    name: 'Mixed Veg Uttapam',
    image: 'https://i.pinimg.com/736x/43/dc/c4/43dcc40e164adb1345f6a25e753dd7ec.jpg',
    imageMetadata: {
      alt: 'Mixed vegetable uttapam',
      caption: 'Thick pancake topped with mixed vegetables and herbs',
      photographer: 'Anil Sharma'
    },
    description: 'Thick pancake topped with mixed vegetables and herbs',
    category: 'uttapam',
    price: 95,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 18,
    ingredients: ['rice', 'urad dal', 'mixed vegetables', 'herbs', 'spices'],
    nutritionalInfo: { calories: 220, protein: 8, carbs: 42, fat: 5 }
  },

  // Vada varieties
  {
    name: 'Medu Vada',
    image: 'https://i.pinimg.com/1200x/da/93/43/da93431f3049ead0dc3a807a9348014b.jpg',
    imageMetadata: {
      alt: 'Crispy medu vada fritters',
      caption: 'Savory fried donut made from urad dal, crispy outside and soft inside',
      photographer: 'Anil Sharma'
    },
    description: 'Savory fried donut made from urad dal, crispy outside and soft inside',
    category: 'vada',
    price: 40,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 12,
    ingredients: ['urad dal', 'onion', 'green chilies', 'ginger', 'curry leaves'],
    nutritionalInfo: { calories: 150, protein: 6, carbs: 20, fat: 6 }
  },
  {
    name: 'Sambar Vada',
    image: 'https://i.pinimg.com/1200x/db/76/17/db7617336073d6413f60788bf3e03563.jpg',
    imageMetadata: {
      alt: 'Sambar vada with lentil soup',
      caption: 'Medu vada soaked in hot and tangy sambar',
      photographer: 'Anil Sharma'
    },
    description: 'Medu vada soaked in hot and tangy sambar',
    category: 'vada',
    price: 60,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 15,
    ingredients: ['urad dal', 'sambar vegetables', 'tamarind', 'spices'],
    nutritionalInfo: { calories: 200, protein: 8, carbs: 28, fat: 7 }
  },

  // Meals
  {
    name: 'South Indian Thali',
    image: 'https://i.pinimg.com/736x/90/45/d5/9045d57300b9da5ec55b40f157032a69.jpg',
    imageMetadata: {
      alt: 'Complete South Indian thali meal',
      caption: 'Complete meal with rice, sambar, rasam, poriyal, curd, and pickle',
      photographer: 'Deepal Tamang'
    },
    description: 'Complete meal with rice, sambar, rasam, poriyal, curd, and pickle',
    category: 'meals',
    price: 150,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 25,
    ingredients: ['rice', 'sambar', 'rasam', 'vegetables', 'curd', 'pickle'],
    nutritionalInfo: { calories: 450, protein: 15, carbs: 80, fat: 12 }
  },
  {
    name: 'Mini Meals',
    image: 'https://i.pinimg.com/1200x/22/79/60/22796096d9c63708fb5bdddd27fa10fe.jpg',
    imageMetadata: {
      alt: 'Mini South Indian meal',
      caption: 'Smaller portion of thali with limited dishes',
      photographer: 'Deepal Tamang'
    },
    description: 'Smaller portion of thali with limited dishes',
    category: 'meals',
    price: 100,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 20,
    ingredients: ['rice', 'sambar', 'poriyal', 'curd'],
    nutritionalInfo: { calories: 350, protein: 12, carbs: 65, fat: 9 }
  },

  // Beverages
  {
    name: 'Filter Coffee',
    image: 'https://i.pinimg.com/1200x/53/42/17/5342179f61c16fab2efdb78e9f04597e.jpg',
    imageMetadata: {
      alt: 'Traditional South Indian filter coffee',
      caption: 'Traditional South Indian filter coffee, strong and aromatic',
      photographer: 'Susan Wilkinson'
    },
    description: 'Traditional South Indian filter coffee, strong and aromatic',
    category: 'beverages',
    price: 30,
    isVegetarian: true,
    spiceLevel: 'mild',
    preparationTime: 5,
    ingredients: ['coffee powder', 'milk', 'sugar'],
    nutritionalInfo: { calories: 80, protein: 2, carbs: 15, fat: 2 }
  },
  {
    name: 'Masala Tea',
    image: 'https://i.pinimg.com/1200x/21/5a/d3/215ad3108888619f42eeb5dfad483aa4.jpg',
    imageMetadata: {
      alt: 'Spiced Indian masala tea',
      caption: 'Spiced tea with cardamom, ginger, and cloves',
      photographer: 'Susan Wilkinson'
    },
    description: 'Spiced tea with cardamom, ginger, and cloves',
    category: 'beverages',
    price: 25,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 5,
    ingredients: ['tea', 'milk', 'sugar', 'cardamom', 'ginger', 'cloves'],
    nutritionalInfo: { calories: 60, protein: 1, carbs: 12, fat: 1 }
  },
  {
    name: 'Fresh Lime Soda',
    image: 'https://i.pinimg.com/1200x/e8/ca/20/e8ca2014414853d81e9e69962670899f.jpg',
    imageMetadata: {
      alt: 'Refreshing lime soda drink',
      caption: 'Refreshing lime soda with mint and salt',
      photographer: 'Susan Wilkinson'
    },
    description: 'Refreshing lime soda with mint and salt',
    category: 'beverages',
    price: 40,
    isVegetarian: true,
    spiceLevel: 'mild',
    preparationTime: 3,
    ingredients: ['lime', 'soda', 'mint', 'salt', 'sugar'],
    nutritionalInfo: { calories: 45, protein: 0, carbs: 11, fat: 0 }
  },

  // Snacks
  {
    name: 'Bajji',
    image: 'https://i.pinimg.com/1200x/ac/92/db/ac92dba9669d5ff3fa06a1ff84b9fdc8.jpg',
    imageMetadata: {
      alt: 'Crispy onion bajji fritters',
      caption: 'Crispy fritters made with onions and gram flour',
      photographer: 'Anil Sharma'
    },
    description: 'Crispy fritters made with onions and gram flour',
    category: 'snacks',
    price: 50,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 10,
    ingredients: ['onion', 'gram flour', 'spices', 'oil'],
    nutritionalInfo: { calories: 180, protein: 4, carbs: 20, fat: 10 }
  },
  {
    name: 'Bonda',
    image: 'https://i.pinimg.com/1200x/b1/bb/2f/b1bb2f620efe58ce2184869c0bc3fd9e.jpg',
    imageMetadata: {
      alt: 'Crispy potato bonda',
      caption: 'Deep-fried potato balls spiced with herbs',
      photographer: 'Anil Sharma'
    },
    description: 'Deep-fried potato balls spiced with herbs',
    category: 'snacks',
    price: 45,
    isVegetarian: true,
    spiceLevel: 'medium',
    preparationTime: 12,
    ingredients: ['potato', 'gram flour', 'spices', 'coriander'],
    nutritionalInfo: { calories: 160, protein: 3, carbs: 18, fat: 8 }
  },

  // Desserts
  {
    name: 'Payasam',
    image: 'https://i.pinimg.com/736x/41/18/1d/41181d88422b1d40796228d94ae8a6a1.jpg',
    imageMetadata: {
      alt: 'Traditional South Indian payasam dessert',
      caption: 'Sweet rice pudding with cardamom and nuts',
      photographer: 'Susan Wilkinson'
    },
    description: 'Sweet rice pudding with cardamom and nuts',
    category: 'desserts',
    price: 60,
    isVegetarian: true,
    spiceLevel: 'mild',
    preparationTime: 30,
    ingredients: ['rice', 'milk', 'sugar', 'cardamom', 'cashews', 'raisins'],
    nutritionalInfo: { calories: 220, protein: 5, carbs: 35, fat: 8 }
  },
  {
    name: 'Gulab Jamun',
    image: 'https://i.pinimg.com/736x/2d/01/4f/2d014f0c4ef9b657e8cacbb21460dd6b.jpg',
    imageMetadata: {
      alt: 'Sweet gulab jamun in syrup',
      caption: 'Soft milk solids balls soaked in rose syrup',
      photographer: 'Susan Wilkinson'
    },
    description: 'Soft milk solids balls soaked in rose syrup',
    category: 'desserts',
    price: 50,
    isVegetarian: true,
    spiceLevel: 'mild',
    preparationTime: 20,
    ingredients: ['milk solids', 'sugar', 'rose water', 'cardamom'],
    nutritionalInfo: { calories: 180, protein: 3, carbs: 30, fat: 6 }
  }
];

// Sample users
const users = [
  {
    name: 'Admin User',
    email: 'admin@restaurant.com',
    password: 'admin123',
    role: 'admin',
    phone: '9876543210',
    address: {
      street: '123 Admin Street',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560001'
    }
  },
  {
    name: 'Staff User',
    email: 'staff@restaurant.com',
    password: 'staff123',
    role: 'staff',
    phone: '9876543211',
    address: {
      street: '456 Staff Street',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560002'
    }
  },
  {
    name: 'Test Customer',
    email: 'customer@example.com',
    password: 'customer123',
    role: 'user',
    phone: '9876543212',
    address: {
      street: '789 Customer Street',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560003'
    }
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/south-indian-restaurant');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('Cleared existing data');

    // Insert users
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        return { ...user, password: hashedPassword };
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`Created ${createdUsers.length} users`);

    // Insert menu items
    const createdMenuItems = await MenuItem.insertMany(menuItems);
    console.log(`Created ${createdMenuItems.length} menu items`);

    console.log('Database seeded successfully!');
    console.log('\nDefault Login Credentials:');
    console.log('Admin: admin@restaurant.com / admin123');
    console.log('Staff: staff@restaurant.com / staff123');
    console.log('Customer: customer@example.com / customer123');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the seed function
seedDatabase();
