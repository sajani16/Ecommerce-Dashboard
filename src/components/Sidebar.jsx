// components/Sidebar.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, Box, ShoppingCart, Users, User } from "lucide-react";
import { useAuth } from "./AuthContext";

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Submenu state (open by default)
  const [productsOpen,setProductsOpen] = useState(true);
  const [ordersOpen , setOrdersOpen] = useState(true);
  const [customersOpen , setCustomersOpen] = useState(true);

  return (
    <aside className="w-72 bg-white border-r border-gray-200 flex-shrink-0">
      <div className="p-4 flex flex-col min-h-screen sticky top-0">
        {/* Logo */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-red-600">SnapCart</h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-auto space-y-1">
          {/* Dashboard */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2 rounded mb-2 ${
                isActive
                  ? "bg-red-600 text-white font-semibold"
                  : "text-gray-700 hover:bg-gray-100 hover:text-black"
              }`
            }
          >
            <Home className="w-4 h-4" /> Dashboard
          </NavLink>

          {/* Products Submenu */}
          <div className="mb-3">
            <button className="w-full flex items-center justify-between px-4 py-2 text-left text-sm font-medium text-gray-700 rounded hover:bg-gray-100" onClick={() => setProductsOpen(!productsOpen)}>
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-gray-500" /> Products
              </div>
              <span className="text-xs">▾</span>
            </button>
            {productsOpen && (
              <div className="mt-1 ml-6 space-y-1">
                <NavLink
                  to="/products/list"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Product List
                </NavLink>
                <NavLink
                  to="/products/grid"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Product Grid
                </NavLink>
                <NavLink
                  to="/products/1"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Product Details
                </NavLink>
                <NavLink
                  to="/products/add"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Add Product
                </NavLink>
              </div>
            )}
          </div>

          {/* Orders Submenu */}
          <div className="mb-3">
            <button className="w-full flex items-center justify-between px-4 py-2 text-left text-sm font-medium text-gray-700 rounded hover:bg-gray-100" onClick={() => setOrdersOpen(!ordersOpen)}>
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-gray-500" /> Orders
              </div>
              <span className="text-xs">▾</span>
            </button>
            {ordersOpen && (
              <div className="mt-1 ml-6 space-y-1">
                <NavLink
                  to="/orders/list"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Order List
                </NavLink>
                <NavLink
                  to="/orders/1"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Order Details
                </NavLink>
              </div>
            )}
          </div>

          {/* Customers Submenu */}
          <div className="mb-3">
            <button className="w-full flex items-center justify-between px-4 py-2 text-left text-sm font-medium text-gray-700 rounded hover:bg-gray-100" onClick={() => setCustomersOpen(!customersOpen)}>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gray-500" /> Customers
              </div>
              <span className="text-xs">▾</span>
            </button>
            {customersOpen && (
              <div className="mt-1 ml-6 space-y-1">
                <NavLink
                  to="/customers/list"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Customer List
                </NavLink>
                <NavLink
                  to="/customers/1"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded text-sm ${
                      isActive
                        ? "bg-red-600 text-white font-semibold hover:bg-red-700"
                        : "text-gray-600 hover:text-black hover:bg-gray-100"
                    }`
                  }
                >
                  Customer Details
                </NavLink>
              </div>
            )}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-white hover:bg-red-700 bg-red-600 rounded w-full mt-6"
          >
            <User className="w-4 h-4" /> Logout
          </button>
        </nav>
      </div>
    </aside>
  );
}
