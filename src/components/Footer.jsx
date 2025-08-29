import React from "react";

export default function Footer() {
  return (
    <footer className="relative z-10 py-10 px-6 md:px-20 bg-fuchsia-700 text-pink-100 text-center">
      <p className="mb-2">© 2025 GlowSkin Care. All rights reserved.</p>
      <div className="flex gap-6 justify-center">
        <a href="#" className="hover:text-white">Instagram</a>
        <a href="#" className="hover:text-white">Facebook</a>
        <a href="#" className="hover:text-white">Twitter</a>
      </div>
    </footer>
  );
}
