import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, User, Heart, ShoppingCart } from "lucide-react";

export default function HomePage() {
  const featuredProducts = [
    { name: "Aloe Vera Face Wash", img: "/images/facewash.png", desc: "Gentle cleanser for all skin types.", price: "₹299" },
    { name: "SPF 50 Sunscreen", img: "/images/sunscreen.png", desc: "Protects against UVA & UVB rays.", price: "₹499" },
    { name: "Vitamin C Serum", img: "/images/serum.png", desc: "Brightens & evens skin tone.", price: "₹699" },
  ];

  const testimonials = [
    { text: "GlowSkin's aloe face wash is a game-changer! My skin feels fresh and smooth.", author: "Srinanty Ghosh" },
    { text: "The sunscreen is lightweight and doesn’t leave a white cast. Love it!", author: "Tanisha Chakroborty" },
    { text: "The Vitamin C serum gave me glowing skin within weeks. Highly recommend!", author: "Saara Mahato" },
  ];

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
              <span className="absolute -top-2 -right-2 bg-fuchsia-600 text-white text-xs rounded-full px-1">
                2
              </span>
            </Link>
            <Link to="/profile" className="group">
              <User className="w-6 h-6 text-gray-600 group-hover:text-fuchsia-600 transition" />
            </Link>
          </div>
        </div>
      </header>

      {/* ===== Background Effects ===== */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 rounded-full bg-pink-300 opacity-30 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-fuchsia-300 opacity-30 blur-3xl"
        animate={{ y: [0, -40, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />

      {/* ===== Hero Section ===== */}
      <section className="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20">
        {/* Text Section */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            GlowSkin <span className="text-fuchsia-600">Care</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-lg mb-6">
            Natural skincare made with love 💖. Our dermatologist-tested products
            keep your skin hydrated, glowing, and healthy every day.
          </p>

          <div className="flex gap-4 justify-center md:justify-start">
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 text-lg rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white shadow-lg"
              >
                View Products
              </motion.button>
            </Link>
            <button className="px-6 py-3 text-lg rounded-2xl border border-fuchsia-500 hover:bg-pink-100">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Product Image */}
        <motion.div
          className="flex-1 flex justify-center mt-10 md:mt-0"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="p-6 rounded-2xl shadow-lg bg-white/80 backdrop-blur-md">
            <div className="flex flex-col items-center">
              <img
                src="/images/cream.png"
                alt="Skincare Product"
                className="w-64 h-auto drop-shadow-2xl"
              />
              <h3 className="mt-4 text-xl font-semibold text-gray-700">
                Herbal Glow Cream
              </h3>
              <p className="text-gray-500 text-sm">
                Hydrates & nourishes your skin naturally
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== Featured Products ===== */}
      <section className="relative z-10 py-10 px-6 md:px-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
          ✨ Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {featuredProducts.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="p-6 rounded-2xl shadow-lg bg-white hover:scale-105 transition">
                <div className="flex flex-col items-center">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-40 h-auto mb-4"
                  />
                  <h3 className="text-lg font-semibold text-gray-700">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-2">{product.desc}</p>
                  <p className="text-fuchsia-600 font-bold">{product.price}</p>
                  <button className="mt-3 w-full rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white py-2">
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="relative z-10 py-16 px-6 md:px-20 bg-pink-100/60">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
          💬 What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="p-6 rounded-2xl shadow-lg bg-white">
                <p className="text-gray-600 italic mb-3">“{review.text}”</p>
                <p className="text-fuchsia-600 font-semibold">
                  - {review.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="relative z-10 py-10 px-6 md:px-20 bg-fuchsia-700 text-pink-100 text-center">
        <p className="mb-2">© 2025 GlowSkin Care. All rights reserved.</p>
        <div className="flex gap-6 justify-center">
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">Facebook</a>
          <a href="#" className="hover:text-white">Twitter</a>
        </div>
      </footer>
    </div>
  );
}
