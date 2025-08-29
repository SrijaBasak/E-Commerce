import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, User, Heart, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Products() {
  const { addToCart, totalItems } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Product List with correct image paths
  const products = [
    { name: "Aloe Vera Face Wash", img: "/images/facewash.png", desc: "Gentle daily cleanser for fresh skin.", price: "₹299", category: "Cleanser" },
    { name: "Herbal Glow Cream", img: "/images/cream.png", desc: "Hydrates & nourishes your skin naturally.", price: "₹399", category: "Moisturizer" },
    { name: "SPF 50 Sunscreen", img: "/images/sunscreen.png", desc: "Protects against UVA & UVB rays.", price: "₹499", category: "Sun Care" },
    { name: "Vitamin C Serum", img: "/images/serum.png", desc: "Brightens & evens skin tone.", price: "₹699", category: "Serum" },
    { name: "Rose Water Toner", img: "/images/toner.png", desc: "Soothes & refreshes skin instantly.", price: "₹249", category: "Toner" },
    { name: "Night Repair Cream", img: "/images/nightcream.png", desc: "Deeply nourishes while you sleep.", price: "₹599", category: "Moisturizer" },
    { name: "Charcoal Detox Mask", img: "/images/charcoal.png", desc: "Pulls out impurities for a clear complexion.", price: "₹349", category: "Mask" },
    { name: "Green Tea Scrub", img: "/images/scrub.png", desc: "Exfoliates gently and refreshes your skin.", price: "₹299", category: "Scrub" },
  ];

  const categories = [
    "All", "Cleanser", "Moisturizer", "Serum", "Toner", "Sun Care", "Mask", "Scrub"
  ];

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-fuchsia-200">
      {/* ===== NAVBAR ===== */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-gray-700">
            GlowSkin <span className="text-fuchsia-600">Care</span>
          </Link>

          {/* Search Bar */}
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-1 w-1/2 max-w-md shadow-sm">
            <Search className="text-gray-500 w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent w-full focus:outline-none"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-6">
            <Link to="/wishlist" className="relative group">
              <Heart className="w-6 h-6 text-gray-600 group-hover:text-fuchsia-600 transition" />
            </Link>
            <Link to="/cart" className="relative group">
              <ShoppingCart className="w-6 h-6 text-gray-600 group-hover:text-fuchsia-600 transition" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-fuchsia-600 text-white text-xs rounded-full px-1">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link to="/profile" className="group">
              <User className="w-6 h-6 text-gray-600 group-hover:text-fuchsia-600 transition" />
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Background Effects ===== */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-pink-300 opacity-30 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-fuchsia-300 opacity-30 blur-3xl"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      {/* ===== Header Banner ===== */}
      <section className="relative z-10 text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-bold text-gray-800"
        >
          Our <span className="text-fuchsia-600">Products</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg text-gray-700 mt-4 max-w-2xl mx-auto"
        >
          Explore our dermatologist-tested skincare range for healthy and glowing skin.
        </motion.p>
      </section>

      {/* ===== Category Filter Buttons ===== */}
      <section className="relative z-10 flex justify-center gap-4 flex-wrap px-6 mb-10">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-xl shadow text-sm font-medium transition ${
              selectedCategory === cat
                ? "bg-fuchsia-600 text-white"
                : "bg-white hover:bg-pink-100 border border-fuchsia-300 text-gray-700"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </section>

      {/* ===== Product Grid ===== */}
      <section className="relative z-10 px-6 md:px-12 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-lg hover:scale-105 transition"
            >
              <div className="flex flex-col items-center">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-32 h-32 object-cover mb-4 rounded-lg"
                />
                <h3 className="text-lg font-semibold text-gray-700 text-center">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2 text-center">{product.desc}</p>
                <p className="text-fuchsia-600 font-bold text-lg">{product.price}</p>
                <button
                  onClick={() => {
                    addToCart(product);
                    alert(`Added ${product.name} to cart!`);
                  }}
                  className="mt-3 w-full rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white py-2 transition"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="relative z-10 py-10 px-6 md:px-20 bg-fuchsia-700 text-pink-100 text-center">
        <p className="mb-2">© 2025 GlowSkin Care. All rights reserved.</p>
        <div className="flex gap-6 justify-center">
          <a href="https://instagram.com" className="hover:text-white">Instagram</a>
          <a href="https://facebook.com" className="hover:text-white">Facebook</a>
          <a href="https://twitter.com" className="hover:text-white">Twitter</a>
        </div>
      </footer>
    </div>
  );
}