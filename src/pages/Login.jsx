import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, UserCog, User } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome ${isAdmin ? "Admin" : "User "}! Logged in as: ${formData.email}`);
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
        className="bg-white bg-opacity-90 shadow-2xl rounded-2xl p-8 w-full max-w-md"
      >
        {/* Tabs for User/Admin */}
        <div className="flex justify-between mb-6 border-b border-gray-200">
          <button
            className={`flex-1 py-2 text-center font-semibold transition ${
              !isAdmin
                ? "text-fuchsia-700 border-b-2 border-fuchsia-600"
                : "text-gray-500"
            }`}
            onClick={() => setIsAdmin(false)}
          >
            <div className="flex items-center justify-center gap-2">
              <User  size={18} /> User Login
            </div>
          </button>
          <button
            className={`flex-1 py-2 text-center font-semibold transition ${
              isAdmin
                ? "text-fuchsia-700 border-b-2 border-fuchsia-600"
                : "text-gray-500"
            }`}
            onClick={() => setIsAdmin(true)}
          >
            <div className="flex items-center justify-center gap-2">
              <User Cog size={18} /> Admin Login
            </div>
          </button>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-fuchsia-700 text-center mb-4">
          {isAdmin ? "Admin Login" : "User  Login"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <div className="flex items-center border rounded-xl px-3 relative focus-within:border-fuchsia-600 transition">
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

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-fuchsia-600 text-white py-2 rounded-xl hover:bg-fuchsia-700 transition"
          >
            {isAdmin ? "Login as Admin" : "Login as User"}
          </button>

          {/* Links */}
          <p className="mt-3 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <a href="/register" className="text-fuchsia-600 hover:underline">
              Register
            </a>
          </p>
          <p className="text-center text-sm text-fuchsia-600 hover:underline cursor-pointer">
            Forgot Password?
          </p>
        </form>
      </motion.div>
    </div>
  );
}