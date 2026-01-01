const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample Data - Products
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 149.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    description: "Premium wireless headphones with noise cancellation",
    rating: 4.8,
    inStock: true
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 299.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    description: "Advanced smartwatch with health monitoring features",
    rating: 4.6,
    inStock: true
  },
  {
    id: 3,
    name: "Leather Backpack",
    price: 89.99,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
    description: "Handcrafted genuine leather backpack",
    rating: 4.9,
    inStock: true
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 129.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
    description: "Lightweight running shoes with superior comfort",
    rating: 4.7,
    inStock: false
  },
  {
    id: 5,
    name: "Coffee Maker Deluxe",
    price: 199.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300",
    description: "Professional grade coffee maker with grinder",
    rating: 4.5,
    inStock: true
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: 159.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=300",
    description: "RGB mechanical keyboard with cherry switches",
    rating: 4.8,
    inStock: true
  },
  {
    id: 7,
    name: "Plant Pot Set",
    price: 45.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300",
    description: "Minimalist ceramic plant pot collection",
    rating: 4.4,
    inStock: true
  },
  {
    id: 8,
    name: "Yoga Mat Premium",
    price: 69.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300",
    description: "Eco-friendly non-slip yoga mat",
    rating: 4.6,
    inStock: true
  }
];

// Sample Data - Users
const users = [
  { id: 1, name: "Ahmed Khan", email: "ahmed@example.com", role: "Admin" },
  { id: 2, name: "Sara Ali", email: "sara@example.com", role: "User" },
  { id: 3, name: "Bilal Hassan", email: "bilal@example.com", role: "User" },
  { id: 4, name: "Fatima Zahra", email: "fatima@example.com", role: "Moderator" }
];

// Routes

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to the API!",
    endpoints: {
      products: "/api/products",
      users: "/api/users",
      categories: "/api/categories",
      stats: "/api/stats"
    }
  });
});

// Get all products
app.get('/api/products', (req, res) => {
  const { category } = req.query;
  
  if (category) {
    const filtered = products.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }
  
  res.json(products);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  
  res.json(product);
});

// Get all categories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

// Get all users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// Get stats
app.get('/api/stats', (req, res) => {
  res.json({
    totalProducts: products.length,
    totalUsers: users.length,
    inStockProducts: products.filter(p => p.inStock).length,
    averageRating: (products.reduce((acc, p) => acc + p.rating, 0) / products.length).toFixed(2)
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 API endpoints available at http://localhost:${PORT}/api`);
});

