import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [productsMap, setProductsMap] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [editedItems, setEditedItems] = useState([]);

  useEffect(() => {
    async function load() {
      const [orderRes, productsRes] = await Promise.all([
        axios.get(`https://fakestoreapi.com/carts/${id}`),
        axios.get("https://fakestoreapi.com/products"),
      ]);

      const map = {};
      productsRes.data.forEach((p) => (map[p.id] = p));
      setProductsMap(map);

      const o = orderRes.data;
      const items = o.products.map((p) => ({
        productId: p.productId,
        qty: p.quantity,
        product: map[p.productId] || null,
      }));

      setOrder({
        id: o.id,
        userId: o.userId,
        date: new Date(o.date).toLocaleDateString(),
        items,
      });
      setEditedItems(items);
    }

    load();
  }, [id]);

  if (!order) return <div className="text-center py-10">Loading...</div>;

  const handleQtyChange = (index, qty) => {
    const updated = [...editedItems];
    updated[index].qty = qty;
    setEditedItems(updated);
  };

  const handleSave = () => {
    setOrder((prev) => ({ ...prev, items: editedItems }));
    setModalOpen(false);
    toast.success("Order updated successfully!");
  };

  const totalAmount = order.items.reduce(
    (sum, it) => sum + (it.product?.price || 25) * it.qty,
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md relative">
      <ToastContainer position="top-right" autoClose={2000} />
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="text-red-600 hover:text-red-800 font-medium text-sm"
        >
          ← Back
        </button>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition text-sm font-medium"
        >
          Edit Order
        </button>
      </div>

      {/* Order Info */}
      <h2 className="text-2xl font-bold mb-4">Order #{order.id}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 text-gray-700">
        <div>
          <span className="font-semibold">Customer:</span> Customer {order.userId}
        </div>
        <div>
          <span className="font-semibold">Order Date:</span> {order.date}
        </div>
      </div>

      {/* Items Table */}
      <div>
        <h3 className="font-semibold mb-3 text-gray-800 ">Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead className="bg-red-600 text-white">
              <tr>
                <th className="px-4 py-2 text-left">Product</th>
                <th className="px-4 py-2 text-left">Qty</th>
                <th className="px-4 py-2 text-left">Unit Price</th>
                <th className="px-4 py-2 text-left">Total</th>
              </tr>
            </thead>
            <tbody className="bg-red-50">
              {order.items.map((it, i) => (
                <tr key={i} className="border-b hover:bg-gray-50 transition">
                  <td className="px-4 py-2 flex items-center gap-3">
                    <img
                      src={it.product?.image}
                      alt={it.product?.title}
                      className="w-12 h-12 object-contain rounded"
                    />
                    <span className="font-medium">
                      {it.product?.title || `Product ${it.productId}`}
                    </span>
                  </td>
                  <td className="px-4 py-2">{it.qty}</td>
                  <td className="px-4 py-2">${it.product?.price?.toFixed(2) || 25}</td>
                  <td className="px-4 py-2 font-semibold">
                    ${((it.product?.price || 25) * it.qty).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-red-100 font-semibold">
                <td colSpan={3} className="px-4 py-2 text-right">
                  Total:
                </td>
                <td className="px-4 py-2">${totalAmount.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* === Edit Modal === */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-11/12 max-w-lg p-6">
            <h3 className="text-lg font-bold mb-4">Edit Order Items</h3>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {editedItems.map((it, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img
                    src={it.product?.image}
                    alt={it.product?.title}
                    className="w-12 h-12 object-contain rounded"
                  />
                  <div className="flex-1">
                    <div className="font-medium">{it.product?.title || it.productId}</div>
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={it.qty}
                    onChange={(e) => handleQtyChange(i, parseInt(e.target.value))}
                    className="w-16 border rounded px-2 py-1"
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded border hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
