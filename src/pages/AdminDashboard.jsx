import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-green-600">
          Admin Panel
        </div>

        <nav className="flex-1 p-4 space-y-3">
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="block w-full text-left px-3 py-2 rounded hover:bg-green-600"
          >
            📊 Dashboard
          </button>

          <button
            onClick={() => navigate("/admin/products")}
            className="block w-full text-left px-3 py-2 rounded hover:bg-green-600"
          >
            📦 Products
          </button>

          <button
            onClick={() => navigate("/admin/add-product")}
            className="block w-full text-left px-3 py-2 rounded hover:bg-green-600"
          >
            ➕ Add Product
          </button>
        </nav>

        <div className="p-4 border-t border-green-600">
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome, Admin 👋
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Dashboard cards */}
          <div className="bg-white p-6 rounded shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-gray-700">Total Products</h2>
            <p className="text-4xl font-bold text-green-600 mt-2">24</p>
          </div>

          <div className="bg-white p-6 rounded shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-gray-700">Orders</h2>
            <p className="text-4xl font-bold text-green-600 mt-2">10</p>
          </div>

          <div className="bg-white p-6 rounded shadow hover:shadow-md transition">
            <h2 className="text-xl font-semibold text-gray-700">Revenue</h2>
            <p className="text-4xl font-bold text-green-600 mt-2">₹12,340</p>
          </div>
        </div>
      </main>
    </div>
  );
}
