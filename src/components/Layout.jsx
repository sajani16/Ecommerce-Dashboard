import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className=" p-6 flex-1 overflow-auto">
        <div className=" min-h-screen">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
