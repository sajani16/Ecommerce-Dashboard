import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

import {
  products,
  customers,
  orders,
  weeklySales,
  orderComparison,
  categoryData,
  revenueData,
  customerData,
} from "../mockData/mockData";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [weekly, setWeekly] = useState([]);
  const [orderComp, setOrderComp] = useState([]);
  const [category, setCategory] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [customer, setCustomer] = useState([]);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const totalRevenue = orders.reduce((sum, cart) => {
      return (
        sum +
        cart.products.reduce((cartSum, item) => {
          const product = products.find((p) => p.id === item.productId);
          return cartSum + (product?.price || 0) * item.quantity;
        }, 0)
      );
    }, 0);

    setStats({
      products: products.length,
      customers: customers.length,
      orders: orders.length,
      revenue: totalRevenue,
    });

    setWeekly(weeklySales);
    setOrderComp(orderComparison);
    setCategory(categoryData);
    setRevenue(revenueData);
    setCustomer(customerData);
  }, []);

  return (
    <div className="p-6 bg-red-100 min-h-screen space-y-6">
      {/* ===== Stats Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(stats).map(([key, value]) => (
          <div
            key={key}
            className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm"
          >
            <div className="text-sm text-gray-500 capitalize">{key}</div>
            <div className="text-2xl font-semibold text-red-600">
              {key === "revenue" ? `$${value}` : value}
            </div>
          </div>
        ))}
      </div>

      {/* ===== Main Grid ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {/* Weekly Sales */}
        <ChartBox
          title="Weekly Sales"
          className="col-span-1 md:col-span-2 lg:col-span-6"
        >
          <BarChart data={weekly}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#DC2626" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartBox>

        {/* Revenue Over Time */}
        <ChartBox
          title="Revenue Over Time"
          className="col-span-1 md:col-span-2 lg:col-span-6"
        >
          <LineChart data={revenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#F59E0B"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ChartBox>

        {/* Product Weightage */}
        <ChartBox
          title="Product Weightage"
          className="col-span-1 md:col-span-1 lg:col-span-4"
        >
          <PieChart>
            <Pie
              data={category}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label
            >
              {category.map((entry, i) => (
                <Cell
                  key={i}
                  fill={["#DC2626", "#F59E0B", "#12548F", "#111827"][i % 4]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ChartBox>

        {/* Customer Acquisition */}
        <ChartBox
          title="Customer Acquisition"
          className="col-span-1 md:col-span-1 lg:col-span-8"
        >
          <AreaChart data={customer}>
            <defs>
              <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#DC2626" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="customers"
              stroke="#DC2626"
              fill="url(#colorCustomers)"
            />
          </AreaChart>
        </ChartBox>

        {/* Order Comparison */}
        <ChartBox
          title="Order Comparison"
          className="col-span-1 md:col-span-2 lg:col-span-6"
        >
          <BarChart data={orderComp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="current" fill="#DC2626" radius={[4, 4, 0, 0]} />
            <Bar dataKey="previous" fill="#12548F" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartBox>

        {/* Recent Orders */}
        <div className="col-span-1 md:col-span-2 lg:col-span-6 bg-white border border-gray-200 p-4 rounded-lg shadow-sm overflow-auto max-h-96">
          <h3 className="font-semibold mb-3 text-red-600">Recent Orders</h3>
          <table className="w-full text-gray-700">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="p-2 border-b border-gray-200">Order ID</th>
                <th className="p-2 border-b border-gray-200">Products</th>
                <th className="p-2 border-b border-gray-200">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const total = order.products.reduce((sum, item) => {
                  const product = products.find((p) => p.id === item.productId);
                  return sum + (product?.price || 0) * item.quantity;
                }, 0);
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="p-2 border-b border-gray-200">{order.id}</td>
                    <td className="p-2 border-b border-gray-200">
                      {order.products.map((p) => {
                        const product = products.find(
                          (prod) => prod.id === p.productId
                        );
                        return `${product?.title} x${p.quantity} `;
                      })}
                    </td>
                    <td className="p-2 border-b border-gray-200">${total}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ===== ChartBox Wrapper =====
function ChartBox({ title, children, className }) {
  return (
    <div
      className={`bg-white border border-gray-200 p-4 rounded-lg shadow-sm ${className}`}
    >
      <h3 className="font-semibold mb-3 text-gray-800">{title}</h3>
      <div className="w-full h-64 md:h-80 lg:h-96">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
