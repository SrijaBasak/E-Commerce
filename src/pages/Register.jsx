import React, { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Home,
  Landmark,
  Eye,
  EyeOff,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
    address: "",
    pincode: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome, ${formData.name}! Registration successful 🎉`);
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/images/register-bg.png')" }}
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-white bg-opacity-90 shadow-2xl rounded-2xl p-8 w-full max-w-lg"
      >
        <h2 className="text-3xl font-bold text-fuchsia-700 mb-6 text-center">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition">
            <User className="text-fuchsia-600 mr-2" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition">
            <Mail className="text-fuchsia-600 mr-2" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition relative">
            <Lock className="text-fuchsia-600 mr-2" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none pr-8"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 text-fuchsia-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Mobile */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition">
            <Phone className="text-fuchsia-600 mr-2" />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none"
            />
          </div>

          {/* Gender */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition">
            <Landmark className="text-fuchsia-600 mr-2" />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none bg-transparent"
            >
              <option value="">Select Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Address */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition">
            <Home className="text-fuchsia-600 mr-2" />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none"
            />
          </div>

          {/* Pincode */}
          <div className="flex items-center border rounded-xl px-3 focus-within:border-fuchsia-600 transition">
            <MapPin className="text-fuchsia-600 mr-2" />
            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              required
              className="w-full py-2 outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-fuchsia-600 text-white py-2 rounded-xl hover:bg-fuchsia-700 transition"
          >
            Register
          </button>

          {/* Login Link */}
          <p className="mt-4 text-sm text-center text-gray-600">
            Already have an account?{" "}
            <a href="#" className="text-fuchsia-600 hover:underline">
              Login
            </a>
          </p>
        </form>
      </motion.div>
    </div>
  );
}