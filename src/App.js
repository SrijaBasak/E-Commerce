import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Homepage from "./pages/Home";
import Products from "./pages/Products";
import CartProvider from "./context/CartContext";

// Placeholder components for other pages
const Wishlist = () => (
  <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-fuchsia-200 flex items-center justify-center">
    <h1 className="text-4xl font-bold text-gray-800">Wishlist Page</h1>
  </div>
);

const Cart = () => (
  <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-fuchsia-200 flex items-center justify-center">
    <h1 className="text-4xl font-bold text-gray-800">Cart Page</h1>
  </div>
);

const Profile = () => (
  <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-fuchsia-200 flex items-center justify-center">
    <h1 className="text-4xl font-bold text-gray-800">Profile Page</h1>
  </div>
);

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/products" element={<Products />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;