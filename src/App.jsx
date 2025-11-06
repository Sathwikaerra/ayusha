import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



// Pages
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import ProductList from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
// import Admin from "./pages/Admin";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import AddProduct from "./pages/AddProduct";
import AdminProducts from "./pages/AdminProducts";


// ✅ PrivateRoute wrapper (for authenticated users)
const PrivateRoute = ({ children }) => {
  const { token } = useSelector((state) => state.user);
  return token ? children : <Navigate to="/" />;
};

export default function App() {
  const { user, token } = useSelector((state) => state.user);
    const adminData = JSON.parse(localStorage.getItem("admin"));

  return (
    <Router>
      {/* Toast notifications */}
      <ToastContainer position="top-center" autoClose={3000} />

      <Routes>
        {/* Public: Landing/Login/Register */}
        <Route
          path="/"
          element={user && token ? <Navigate to="/home" /> : <Landing />}
        />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />

        {/* Protected routes */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <ProductList />
            </PrivateRoute>
          }
        />
        <Route
          path="/products/:id"
          element={
            <PrivateRoute>
              <ProductDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <Checkout />
            </PrivateRoute>
          }
        />
        {/* <Route
          path="/admin"
          element={
            <PrivateRoute>
              <Admin />
            </PrivateRoute>
          }
        /> */}
         <Route
          path="/admin/login"
          element={!adminData ? <AdminLogin /> : <Navigate to="/admin/dashboard" />}
        />
        <Route
          path="/admin/register"
          element={!adminData ? <AdminRegister /> : <Navigate to="/admin/dashboard" />}
        />
        <Route
          path="/admin/dashboard"
          element={adminData ? <AdminDashboard /> : <Navigate to="/admin/login" />}
        />
        <Route
          path="/admin/add-product"
          element={adminData ? <AddProduct /> : <Navigate to="/admin/login" />}
        />
        <Route path="/admin/products"

         element={adminData ? <AdminProducts />:<Navigate to="/admin/login"/> } />

        {/* Public contact page */}
        <Route path="/contact" element={<Contact />} />

        {/* 404 fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
