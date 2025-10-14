// App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ProductList from "./pages/products/ProductList";
import ProductGrid from "./pages/products/ProductGrid";
import ProductDetails from "./pages/products/ProductDetails";
import AddProduct from "./pages/products/AddProduct";
import EditProduct from "./pages/products/EditProduct";

import Orders from "./pages/orders/Orders";
import OrderDetails from "./pages/orders/OrderDetails";

import Customers from "./pages/customers/Customers";
import CustomerDetails from "./pages/customers/CustomerDetails";

import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./components/AuthContext";
import { ThemeProvider } from "./components/ThemeContext";

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <Routes>
            {/* Public route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />

              {/* Products */}
              <Route path="products">
                <Route index element={<ProductList />} />
                <Route path="list" element={<ProductList />} />
                <Route path="grid" element={<ProductGrid />} />
                <Route path="add" element={<AddProduct />} />
                <Route path="edit/:id" element={<EditProduct />} />
                <Route path=":id" element={<ProductDetails />} />
              </Route>

              {/* Orders */}
              <Route path="orders">
                <Route index element={<Orders />} />
                <Route path="list" element={<Orders />} />
                <Route path=":id" element={<OrderDetails />} />
              </Route>

              {/* Customers */}
              <Route path="customers">
                <Route index element={<Customers />} />
                <Route path="list" element={<Customers />} />
                <Route path=":id" element={<CustomerDetails />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <ToastContainer position="bottom-left" autoClose={2500} />
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}
