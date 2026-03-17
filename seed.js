require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  // === NIKE ===
  {
    name: 'Nike Air Max 270',
    brand: 'Nike',
    price: 129.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80'
    ],
    category: 'Lifestyle',
    gender: 'Men',
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.5,
    numReviews: 128,
    description: 'The Nike Air Max 270 features Nike\'s biggest heel Air unit yet for an incredibly plush ride. Designed for all-day comfort, the shoe draws inspiration from Air Max icons.',
    features: ['Biggest heel Air unit', 'Mesh upper for breathability', 'Foam midsole for cushioning'],
    inStock: true,
    featured: true
  },
  {
    name: 'Nike Air Force 1',
    brand: 'Nike',
    price: 109.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Unisex',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    rating: 4.8,
    numReviews: 342,
    description: 'The radiance lives on in the Nike Air Force 1, the b-ball icon that puts a fresh spin on what you know best.',
    features: ['Leather upper', 'Perforations for breathability', 'Air-cushioned sole'],
    inStock: true,
    featured: true
  },
  {
    name: 'Nike React Infinity Run',
    brand: 'Nike',
    price: 149.99,
    originalPrice: 179.99,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80'],
    category: 'Running',
    gender: 'Men',
    sizes: [7, 8, 9, 10, 11],
    rating: 4.6,
    numReviews: 95,
    description: 'Designed to help reduce injury and keep you running, the Nike React Infinity Run Flyknit has more foam and improved upper details.',
    features: ['React foam for smooth ride', 'Flyknit upper', 'Wide platform for stability'],
    inStock: true,
    featured: false
  },
  {
    name: 'Nike Zoom Pegasus 40',
    brand: 'Nike',
    price: 139.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80'],
    category: 'Running',
    gender: 'Women',
    sizes: [5, 6, 7, 8, 9, 10],
    rating: 4.4,
    numReviews: 67,
    description: 'The Nike Zoom Pegasus 40 continues the legacy of the iconic running shoe, providing reliable cushioning for everyday runs.',
    features: ['Air Zoom units', 'Engineered mesh upper', 'Rubber outsole'],
    inStock: true,
    featured: false
  },
  {
    name: 'Nike LeBron 21',
    brand: 'Nike',
    price: 199.99,
    originalPrice: 229.99,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80'],
    category: 'Basketball',
    gender: 'Men',
    sizes: [8, 9, 10, 11, 12, 13],
    rating: 4.7,
    numReviews: 54,
    description: 'Signature shoe of LeBron James with premium cushioning and support for elite basketball performance.',
    features: ['Max Air heel unit', 'Zoom Air forefoot', 'Traction pattern for court grip'],
    inStock: true,
    featured: true
  },

  // === ADIDAS ===
  {
    name: 'Adidas Ultraboost 23',
    brand: 'Adidas',
    price: 179.99,
    originalPrice: 209.99,
    image: 'https://images.unsplash.com/photo-1556906781-9a412961d28d?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1556906781-9a412961d28d?w=600&q=80'],
    category: 'Running',
    gender: 'Unisex',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    rating: 5.0,
    numReviews: 213,
    description: 'The Adidas Ultraboost 23 offers incredible energy return with Boost foam technology, perfect for runners of all levels.',
    features: ['Boost midsole', 'Primeknit upper', 'Continental rubber outsole'],
    inStock: true,
    featured: true
  },
  {
    name: 'Adidas Stan Smith',
    brand: 'Adidas',
    price: 89.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Unisex',
    sizes: [6, 7, 8, 9, 10, 11],
    rating: 4.5,
    numReviews: 189,
    description: 'The iconic Adidas Stan Smith has been a staple of casual style since the 1970s. Clean leather upper with perforated 3-Stripes.',
    features: ['Smooth leather upper', 'Perforated 3-Stripes', 'Cupsole construction'],
    inStock: true,
    featured: false
  },
  {
    name: 'Adidas NMD R1',
    brand: 'Adidas',
    price: 139.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Men',
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.3,
    numReviews: 76,
    description: 'Modern comfort meets retro-inspired style. The NMD R1 features Boost cushioning and a flexible Primeknit upper.',
    features: ['Boost cushioning', 'Primeknit upper', 'EVA plug details'],
    inStock: true,
    featured: false
  },
  {
    name: 'Adidas Gazelle',
    brand: 'Adidas',
    price: 99.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1588361035994-295e21daa761?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1588361035994-295e21daa761?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Women',
    sizes: [5, 6, 7, 8, 9, 10],
    rating: 4.4,
    numReviews: 112,
    description: 'Originally a training shoe in the 1960s, the Adidas Gazelle became a street style icon beloved around the world.',
    features: ['Suede upper', 'T-toe design', 'Low-profile sole'],
    inStock: true,
    featured: false
  },
  {
    name: 'Adidas Samba OG',
    brand: 'Adidas',
    price: 119.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Unisex',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    rating: 4.6,
    numReviews: 98,
    description: 'The Adidas Samba OG is an iconic football-turned-lifestyle sneaker with a sleek silhouette.',
    features: ['Leather and suede upper', 'Gum rubber outsole', 'Low-profile design'],
    inStock: true,
    featured: true
  },

  // === PUMA ===
  {
    name: 'Puma RS-X',
    brand: 'Puma',
    price: 89.99,
    originalPrice: 109.99,
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Men',
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.0,
    numReviews: 67,
    description: 'The Puma RS-X is a chunky, bold lifestyle sneaker that blends retro running aesthetics with modern design.',
    features: ['Mesh and textile upper', 'RS foam cushioning', 'Thick rubber outsole'],
    inStock: true,
    featured: true
  },
  {
    name: 'Puma Suede Classic',
    brand: 'Puma',
    price: 74.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Unisex',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    rating: 4.3,
    numReviews: 145,
    description: 'Since 1968, the Puma Suede has been a cultural icon, appearing in b-boy battles, basketball courts and beyond.',
    features: ['Premium suede upper', 'Formstrip branding', 'Rubber outsole'],
    inStock: true,
    featured: false
  },
  {
    name: 'Puma Velocity Nitro 3',
    brand: 'Puma',
    price: 129.99,
    originalPrice: 149.99,
    image: 'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?w=600&q=80'],
    category: 'Running',
    gender: 'Men',
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.5,
    numReviews: 43,
    description: 'Powered by NITRO foam technology, the Puma Velocity Nitro 3 delivers superior cushioning for daily training runs.',
    features: ['NITRO foam midsole', 'PUMAGRIP outsole', 'Engineered mesh upper'],
    inStock: true,
    featured: false
  },
  {
    name: 'Puma Mayze Stack',
    brand: 'Puma',
    price: 94.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1620138546562-3d41a7d9c0a6?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1620138546562-3d41a7d9c0a6?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Women',
    sizes: [5, 6, 7, 8, 9, 10],
    rating: 4.2,
    numReviews: 58,
    description: 'The Puma Mayze Stack brings chunky platform energy to the classic May silhouette.',
    features: ['Leather upper', 'Platform sole', 'Cushioned footbed'],
    inStock: true,
    featured: false
  },

  // === REEBOK ===
  {
    name: 'Reebok Classic Leather',
    brand: 'Reebok',
    price: 74.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1507464098880-e367bc5d2c08?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1507464098880-e367bc5d2c08?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Women',
    sizes: [5, 6, 7, 8, 9, 10],
    rating: 3.5,
    numReviews: 89,
    description: 'The Reebok Classic Leather is a timeless sneaker that has defined casual style for decades.',
    features: ['Leather upper', 'Die-cut EVA midsole', 'High-abrasion rubber outsole'],
    inStock: true,
    featured: true
  },
  {
    name: 'Reebok Club C 85',
    brand: 'Reebok',
    price: 79.99,
    originalPrice: null,
    image: 'https://images.unsplash.com/photo-1612404730960-5c71577fca11?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1612404730960-5c71577fca11?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Unisex',
    sizes: [6, 7, 8, 9, 10, 11, 12],
    rating: 4.2,
    numReviews: 134,
    description: 'Originally a tennis shoe, the Club C 85 has evolved into an everyday lifestyle staple with clean styling.',
    features: ['Leather upper', 'Padded collar', 'Tennis cupsole'],
    inStock: true,
    featured: false
  },
  {
    name: 'Reebok Nano X4',
    brand: 'Reebok',
    price: 139.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80'],
    category: 'Training',
    gender: 'Men',
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.6,
    numReviews: 71,
    description: 'Built for CrossFit and functional fitness, the Nano X4 delivers stability, flexibility and durability.',
    features: ['Flexweave upper', 'Floatride Energy Foam', 'Wide base for stability'],
    inStock: true,
    featured: false
  },
  {
    name: 'Reebok Instapump Fury',
    brand: 'Reebok',
    price: 169.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=600&q=80'],
    category: 'Lifestyle',
    gender: 'Unisex',
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.4,
    numReviews: 29,
    description: 'An engineering marvel, the Instapump Fury features a pump system that inflates bladders for a custom fit.',
    features: ['Pump inflation system', 'Hexalite cushioning', 'Bold futuristic design'],
    inStock: true,
    featured: false
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products`);

    // Always recreate admin user to ensure correct password hash
    await User.deleteOne({ email: 'admin@shoeverse.com' });
    await User.create({
      name: 'Admin',
      email: 'admin@shoeverse.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('✅ Admin user created → admin@shoeverse.com / admin123');

    mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedDB();

