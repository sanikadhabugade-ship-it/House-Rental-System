// AdminSidebar.js
import React from "react";
import { useNavigate } from "react-router-dom";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Add Property", path: "/admin/addproperty" },
    { label: "Manage Property", path: "/admin/manageproperty" },
    { label: "Booking Management", path: "/admin/booking" },
    { label: "User Management", path: "/admin/users" },
    { label: "Payments", path: "/admin/payments" },
    { label: "Messages", path: "/admin/messages" },
    { label: "Reports", path: "/admin/reports" },
    { label: "Settings", path: "/admin/settings" },
    { label: "Logout", path: "/", danger: true },
  ];

  return (
    <div className="sidebar">
      <h2>🏠 Admin Panel</h2>
      {menuItems.map((item, index) => (
        <div
          key={index}
          className="menu-item"
          onClick={() => navigate(item.path)}
          style={item.danger ? { color: "red" } : {}}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
};

export default AdminSidebar;
