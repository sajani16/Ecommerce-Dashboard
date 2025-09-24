import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Customers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("https://fakestoreapi.com/users").then(r => setUsers(r.data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Customers</h2>
      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full text-gray-700">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Username</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="p-3">{u.name.firstname} {u.name.lastname}</td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">
                  <button onClick={() => navigate(`/customers/${u.id}`)} className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
