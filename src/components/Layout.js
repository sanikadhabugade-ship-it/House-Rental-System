// src/components/Layout.jsx
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import  './Layout.css';

export default function Layout() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Header/Navbar */}
      <header className="navbar">
        <div className="logo">RentEase</div>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/properties">Properties</a>
          <a href="/contactus">Contact Us</a>
        </nav>
        <div className="search-login">
          <input type="text" placeholder="Search..." />
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="signup-btn" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </div>
      </header>

      {/* This is where each page will render */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}
