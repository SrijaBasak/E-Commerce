import React from "react";
// import { useWishlist } from "../context/WishlistContext"; // You'll need this context (similar to CartContext)

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-pink-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-pink-600 mb-4 flex items-center">
          💖 Wishlist
        </h1>
        <p className="text-gray-600 mb-6">
          You have {wishlist.length} item{wishlist.length !== 1 ? "s" : ""}{" "}
          saved
        </p>

        {wishlist.length === 0 ? (
          <p className="text-gray-500 text-center">Your wishlist is empty</p>
        ) : (
          <>
            <div className="space-y-4">
              {wishlist.map((item) => (
                <div
                  key={item.name}
                  className="flex justify-between items-center bg-pink-100 p-4 rounded-xl shadow-sm"
                >
                  <div>
                    <p className="font-semibold text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-600">₹{item.price}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => removeFromWishlist(item)}
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <button
                onClick={clearWishlist}
                className="px-5 py-2 bg-pink-600 text-white rounded-xl hover:bg-pink-700 transition"
              >
                Clear Wishlist
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
