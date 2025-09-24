// pages/customers/CustomerDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function CustomerDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://fakestoreapi.com/users/${id}`).then(r => setUser(r.data));
  }, [id]);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl">
      <button onClick={() => navigate(-1)} className="mb-4 text-sm text-indigo-600">← Back</button>
      <h2 className="text-xl font-bold mb-4">{user.name.firstname} {user.name.lastname}</h2>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p className="mt-2"><strong>Address:</strong> {user.address.city}, {user.address.street}</p>
    </div>
  );
}
