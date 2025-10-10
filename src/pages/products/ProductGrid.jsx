// pages/products/ProductGrid.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((r) => setProducts(r.data));
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Product Grid</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded shadow">
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-36 object-contain mb-3"
            />
            <h3 className="text-sm font-semibold">{p.title}</h3>
            <div className="text-gray-500 text-sm">${p.price}</div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => navigate(`/products/${p.id}`)}
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
