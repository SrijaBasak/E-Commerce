import React from "react";
import { Link } from "react-router-dom";
import { Search, User, Heart, ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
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
  );
}
