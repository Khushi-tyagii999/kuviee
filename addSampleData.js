const mongoose = require('mongoose');
const Product = require('./models/product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB Atlas');
  
  // Sample products data with prices in Rupees
  const products = [
    {
      name: "Men's Casual Shirt",
      description: "Comfortable cotton shirt for everyday wear",
      price: 799,
      category: "men",
      image: "images/men1.jpeg",
      countInStock: 10,
      details: {
        material: "100% Cotton",
        fit: "Regular Fit",
        care: "Machine wash cold",
        features: ["Breathable", "Comfortable", "Stylish"]
      }
    },
    {
      name: "Men's Formal Shirt",
      description: "Perfect for office and formal events",
      price: 1299,
      category: "men",
      image: "images/men2.jpeg",
      countInStock: 8,
      details: {
        material: "Cotton Blend",
        fit: "Slim Fit",
        care: "Dry clean",
        features: ["Wrinkle-free", "Formal Look", "Comfortable"]
      }
    },
    {
      name: "Women's Summer Dress",
      description: "Light and comfortable summer dress",
      price: 999,
      category: "women",
      image: "images/women1.jpeg",
      countInStock: 15,
      details: {
        material: "Rayon",
        fit: "A-line",
        care: "Hand wash",
        features: ["Lightweight", "Breathable", "Stylish"]
      }
    },
    {
      name: "Women's Casual Top",
      description: "Stylish top for casual outings",
      price: 699,
      category: "women",
      image: "images/women2.jpeg",
      countInStock: 12,
      details: {
        material: "Cotton",
        fit: "Regular Fit",
        care: "Machine wash",
        features: ["Comfortable", "Versatile", "Trendy"]
      }
    },
    {
      name: "Kids T-Shirt",
      description: "Fun graphic t-shirt for kids",
      price: 499,
      category: "kids",
      image: "images/kids1.jpeg",
      countInStock: 20,
      details: {
        material: "100% Cotton",
        fit: "Regular Fit",
        care: "Machine wash",
        features: ["Soft", "Durable", "Colorful"]
      }
    },
    {
      name: "Kids Jeans",
      description: "Comfortable jeans for active kids",
      price: 799,
      category: "kids",
      image: "images/kids2.jpeg",
      countInStock: 15,
      details: {
        material: "Denim",
        fit: "Regular Fit",
        care: "Machine wash",
        features: ["Durable", "Comfortable", "Stylish"]
      }
    },
    {
      name: "Wireless Headphones",
      description: "High-quality wireless headphones",
      price: 2499,
      category: "electronics",
      image: "images/ele1.jpg",
      countInStock: 8,
      details: {
        material: "Plastic, Metal",
        fit: "Over-ear",
        care: "Wipe with dry cloth",
        features: ["Wireless", "Noise-cancelling", "Long battery"]
      }
    },
    {
      name: "Smartphone",
      description: "Latest smartphone with great features",
      price: 15999,
      category: "electronics",
      image: "images/ele2.jpg",
      countInStock: 5,
      details: {
        material: "Glass, Metal",
        fit: "Pocket-sized",
        care: "Use screen protector",
        features: ["Fast processor", "Great camera", "Long battery"]
      }
    },
    {
      name: "Face Cream",
      description: "Moisturizing face cream for all skin types",
      price: 299,
      category: "beauty",
      image: "images/c1.jpeg",
      countInStock: 12,
      details: {
        material: "Various natural ingredients",
        fit: "All skin types",
        care: "Apply daily",
        features: ["Moisturizing", "Anti-aging", "Natural"]
      }
    },
    {
      name: "Lipstick Set",
      description: "Premium lipstick set with multiple shades",
      price: 599,
      category: "beauty",
      image: "images/c2.jpeg",
      countInStock: 8,
      details: {
        material: "Various ingredients",
        fit: "All skin types",
        care: "Apply as needed",
        features: ["Long-lasting", "Multiple shades", "Premium quality"]
      }
    }
  ];
  
  return Product.insertMany(products);
})
.then(() => {
  console.log('Sample products added successfully');
  mongoose.connection.close();
})
.catch(err => {
  console.error('Error adding sample data:', err);
  mongoose.connection.close();
});