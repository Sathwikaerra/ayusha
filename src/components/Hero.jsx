import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store";
import { toast } from "react-toastify";

export default function Hero({ onCTA }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    toast.info("You have logged out successfully");
    navigate("/");
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-400 via-emerald-500 to-blue-500 text-white overflow-hidden">
        {/* Decorative background circles */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-300/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
          {/* Text content */}
          <motion.div
            className="text-center md:text-left max-w-xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl font-extrabold mb-4 leading-tight drop-shadow-lg">
              Ayushyaa Foods & Naturals
            </h1>
            <p className="text-lg text-white/90 mb-8 leading-relaxed">
              🌿 Natural foods & personal care made the traditional way — fresh, wholesome, and trusted by families.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start flex-wrap">
              <button
                onClick={() => onCTA("order")}
                className="bg-white text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition shadow-md"
              >
                Order Now
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition shadow-md"
              >
                <span>🛒</span> View Cart
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-500 transition shadow-md"
              >
                <span>🚪</span> Logout
              </button>
            </div>
          </motion.div>

          {/* Logo / image */}
          <motion.div
            className="w-full md:w-1/3 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiKcnJL4dqKvq3LgC8W1WZzHQi46c2bF55mA&s"
              alt="Brand Logo"
              className="h-48 w-auto object-contain rounded-full ring-4 ring-white/50 shadow-2xl bg-white/10 backdrop-blur-sm p-3"
            />
          </motion.div>
        </div>
      </section>

      {/* Back to Roots Section */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-6 text-center md:text-left max-w-3xl">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Back to Roots</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Our story began with a simple belief — bringing wholesome, handmade and natural products to every household. From traditional laddus to herbal care, everything is made with love and rooted in our heritage.
          </p>
        </div>
      </section>
    </>
  );
}
