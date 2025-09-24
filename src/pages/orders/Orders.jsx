import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const itemsPerPage = 6;
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/carts").then(r => {
      const data = r.data.map(o => ({
        id: o.id,
        userId: o.userId,
        date: new Date(o.date).toLocaleDateString(),
        items: o.products,
        status: ["Pending", "Shipped", "Delivered"][Math.floor(Math.random()*3)],
        total: (o.products.length * 30).toFixed(2)
      }));
      setOrders(data);
    });
  }, []);

  const handleCancel = (id) => {
    setOrders(prev => prev.filter(o => o.id !== id));
    toast.info("Order cancelled (local)");
  };

  const filtered = orders.filter(o => o.id.toString().includes(search.trim()));
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const shown = filtered.slice((page-1)*itemsPerPage, page*itemsPerPage);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Orders</h2>

      {/* Search */}
      <div className="mb-3">
        <input
          value={search}
          onChange={e=>setSearch(e.target.value)}
          placeholder="Search by Order ID..."
          className="border px-3 py-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full text-gray-700">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Items</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(o => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="p-3 font-medium">#{o.id}</td>
                <td className="p-3">Customer {o.userId}</td>
                <td className="p-3">{o.date}</td>
                <td className="p-3">{o.items.length}</td>
                <td className="p-3">${o.total}</td>
                <td className="p-3 text-center">
                  <button onClick={() => navigate(`/orders/${o.id}`)} className="px-3 py-1 bg-red-600 text-white rounded mr-2 hover:bg-red-700">View</button>
                  <button onClick={() => handleCancel(o.id)} className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700">Cancel</button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && <tr><td colSpan={6} className="p-4 text-center text-gray-500">No orders found.</td></tr>}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex gap-2 justify-center mt-4">
        <button disabled={page===1} onClick={() => setPage(p=>p-1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
        {[...Array(totalPages)].map((_,i) => <button key={i} onClick={() => setPage(i+1)} className={`px-3 py-1 border rounded ${page===i+1?"bg-red-600 text-white":""}`}>{i+1}</button>)}
        <button disabled={page===totalPages} onClick={() => setPage(p=>p+1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}
