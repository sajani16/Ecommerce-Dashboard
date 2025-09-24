// pages/products/ProductDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/products/${id}`).then(r => setProduct(r.data));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="bg-white p-6 rounded shadow max-w-3xl">
      <button onClick={() => navigate(-1)} className="mb-4 text-sm text-indigo-600">← Back</button>
      <div className="flex gap-6">
        <img src={product.image} alt={product.title} className="w-48 h-48 object-contain" />
        <div>
          <h2 className="text-xl font-bold mb-2">{product.title}</h2>
          <div className="text-gray-600 mb-3">{product.category}</div>
          <div className="text-2xl font-semibold mb-3">${product.price}</div>
          <p className="text-gray-700">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
