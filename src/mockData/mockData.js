// src/data/fakeData.js

export const products = [
  { id: 1, title: "Laptop", category: "Electronics", price: 1000 },
  { id: 2, title: "T-Shirt", category: "Clothing", price: 20 },
  { id: 3, title: "Chair", category: "Furniture", price: 50 },
  { id: 4, title: "Headphones", category: "Electronics", price: 100 },
  { id: 5, title: "Shoes", category: "Clothing", price: 80 },
  { id: 6, title: "Shoes", category: "Clothing", price: 80 },
  { id: 7, title: "Shoes", category: "Clothing", price: 80 },
  { id: 8, title: "Shoes", category: "Clothing", price: 80 },
];

export const customers = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
  { id: 4, name: "Diana" },
];

export const orders = [
  {
    id: 1,
    products: [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 3 },
    ],
  },
  { id: 2, products: [{ productId: 3, quantity: 1 }] },
  { id: 3, products: [{ productId: 4, quantity: 4 }] },
  { id: 4, products: [{ productId: 5, quantity: 2 }] },
];

export const weeklySales = [
  { day: "Mon", sales: 40 },
  { day: "Tue", sales: 55 },
  { day: "Wed", sales: 30 },
  { day: "Thu", sales: 80 },
  { day: "Fri", sales: 60 },
  { day: "Sat", sales: 95 },
  { day: "Sun", sales: 70 },
];

export const orderComparison = [
  { month: "Jan", current: 40, previous: 35 },
  { month: "Feb", current: 50, previous: 45 },
  { month: "Mar", current: 30, previous: 25 },
  { month: "Apr", current: 60, previous: 55 },
  { month: "May", current: 70, previous: 65 },
  { month: "Jun", current: 90, previous: 85 },
];

export const categoryData = [
  { name: "Electronics", value: 2 },
  { name: "Clothing", value: 2 },
  { name: "Furniture", value: 1 },
];

export const revenueData = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 5000 },
  { month: "Mar", revenue: 3000 },
  { month: "Apr", revenue: 6000 },
  { month: "May", revenue: 7000 },
  { month: "Jun", revenue: 9000 },
];

export const customerData = [
  { month: "Jan", customers: 30 },
  { month: "Feb", customers: 45 },
  { month: "Mar", customers: 25 },
  { month: "Apr", customers: 60 },
  { month: "May", customers: 70 },
  { month: "Jun", customers: 90 },
];
