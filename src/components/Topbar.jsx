// components/Topbar.jsx
import React from "react";

export default function Topbar() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200">
      <div className="flex items-center gap-3">
        <button className="p-2 rounded hover:bg-gray-100">☰</button>
        <input
          className="px-3 py-2 border rounded-lg w-80 text-sm"
          placeholder="Search..."
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="text-sm text-gray-600">Notifications</button>
        <img src="https://i.pravatar.cc/40" alt="me" className="w-8 h-8 rounded-full" />
      </div>
    </header>
  );
}
