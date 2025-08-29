import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, totalItems, removeFromCart, updateQuantity, clearCart } =
    useCart();

  return (
    <div className="min-h-screen bg-pink-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-pink-600 mb-4 flex items-center">
          🛒 Your Cart
        </h1>
        <p className="text-gray-600 mb-6">Total Items: {totalItems}</p>

        {items.length === 0 ? (
          <p className="text-gray-500 text-center">Your cart is empty</p>
        ) : (
          <>
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.name}
                  className="flex justify-between items-center bg-pink-100 p-4 rounded-xl shadow-sm"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item, item.quantity - 1)}
                      className="bg-pink-500 text-white px-2 py-1 rounded-lg hover:bg-pink-600"
                    >
                      -
                    </button>
                    <span className="px-3 font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item, item.quantity + 1)}
                      className="bg-pink-500 text-white px-2 py-1 rounded-lg hover:bg-pink-600"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item)}
                      className="ml-3 text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <button
                onClick={clearCart}
                className="px-5 py-2 bg-pink-600 text-white rounded-xl hover:bg-pink-700 transition"
              >
                Clear Cart
              </button>
              <p className="text-xl font-bold text-gray-800">
                Total: ₹
                {items.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0
                )}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
