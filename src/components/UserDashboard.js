// src/UserDashboard.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BrowseProperties from "./BrowseProperties";
import MyProfile from "../User/MyProfile";
import WishlistPage from "../User/WishlistPage";
import MyBookings from "../User/MyBookings";
import Dashboard from "../User/Dashboard";
import { getAuth } from "firebase/auth";
import MessagesEnquiry from "../User/MessagesEnquiry";
import BookingForm from "./BookingForm";
import Payments from "../User/UserPayments";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const navigate = useNavigate();
  const auth = getAuth();
  const currentUser = auth.currentUser;
  const userId = currentUser ? currentUser.uid : null;
  const userName = currentUser ? currentUser.displayName || "User" : "Guest";
  const userPhoto = currentUser ? currentUser.photoURL : null;

  const renderContent = () => {
    if (selectedProperty) {
      return (
        <BookingForm
          property={selectedProperty}
          userId={userId}
          onBack={() => setSelectedProperty(null)}
        />
      );
    }

    switch (activeTab) {
      case "home":
        return <Dashboard userId={userId} />;
      case "profile":
        return <MyProfile />;
      case "bookings":
        return <MyBookings />;
      case "browse":
        return <BrowseProperties onBookNow={setSelectedProperty} />;
      case "favorites":
        return <WishlistPage />;
      case "messages":
        return <MessagesEnquiry fromDashboard={true} />;
      case "payments":
        return <Payments userId={userId} />;
      default:
        return <h2>🏡 Dashboard</h2>;
    }
  };

  return (
    <div className="dashboard-container">
      <style>{`
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');

        .dashboard-container {
          display: flex;
          height: 100vh;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f5f7fa;
        }

        /* Sidebar */
        .sidebar {
          width: 290px;
          background: linear-gradient(180deg, #6a11cb, #2575fc); /* Option 2: Purple -> Blue */
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 0;
          border-radius: 0 20px 20px 0;
          color: #fff;
          box-shadow: 4px 0 15px rgba(0,0,0,0.08);
          justify-content: space-between;
        }

        /* Top section: website name + user */
        .top-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 1px;
        }

        .website-name {
          font-size: 27px;
          font-weight: bold;
          margin-bottom: 15px;
          margin-top:5px;
        }

        .user-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6a11cb;
          font-weight: bold;
          font-size: 24px;
          overflow: hidden;
          margin-bottom:3px;
          margin-top:5px;
        }
        .user-circle img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
          .user-panel {
  margin-top: 10px;      /* space below user icon */
  font-size: 25px;
  font-weight: bold;
  color: rgba(255, 255, 255, 0.85); /* slightly lighter than white */
  text-align: center;
}

        /* Menu container centered */
        .menu-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          width: 100%;
         
        }

        /* Menu Items */
        .menu-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          width: 85%;
          border-radius: 12px;
          cursor: pointer;
          transition: 0.3s;
          font-weight: 500;
          margin: 6px 0;
        }
        .menu-item i {
          font-size: 20px;
          width: 25px;
        }
        .menu-item span {
          color: #fff;
        }
        .menu-item:hover {
          background: rgba(255,255,255,0.15);
          transform: translateX(5px);
        }
        .menu-item.active {
          background: #ff6b6b;
        }

        /* Main content */
        .content {
          flex: 1;
          padding: 30px 40px;
          overflow-y: auto;
          background: #f5f7fa;
        }

        .content h2 {
          font-size: 30px;
          margin-bottom: 20px;
          color: #1f2937;
        }

        .card {
          background: #fff;
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.12);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .dashboard-container {
            flex-direction: column;
          }
          .sidebar {
            width: 100%;
            flex-direction: row;
            padding: 10px 0;
            overflow-x: auto;
            border-radius: 0;
            justify-content: space-around;
          }
          .menu-item {
            flex-direction: column;
            gap: 4px;
            padding: 8px 10px;
            margin: 0;
            font-size: 12px;
          }
          .menu-item i {
            width: auto;
            font-size: 18px;
          }
          .top-section {
            display: none;
          }
        }
      `}</style>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="top-section">
          <div className="website-name">RentEase</div>
          <div className="user-circle">
            {userPhoto ? <img src={userPhoto} alt="User" /> : userName.charAt(0).toUpperCase()}
            
          </div>
          <div className="user-panel">User Panel</div>
        </div>

        <div className="menu-container">
          <div
            className={`menu-item ${activeTab === "home" ? "active" : ""}`}
            onClick={() => setActiveTab("home")}
          >
            <i className="fas fa-home"></i>
            <span>Dashboard</span>
          </div>

          <div
            className={`menu-item ${activeTab === "browse" ? "active" : ""}`}
            onClick={() => setActiveTab("browse")}
          >
            <i className="fas fa-search"></i>
            <span>Browse properties</span>
          </div>

          <div
            className={`menu-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <i className="fas fa-user"></i>
            <span>Profile</span>
          </div>

          <div
            className={`menu-item ${activeTab === "bookings" ? "active" : ""}`}
            onClick={() => setActiveTab("bookings")}
          >
            <i className="fas fa-calendar-alt"></i>
            <span>Bookings</span>
          </div>

          <div
            className={`menu-item ${activeTab === "favorites" ? "active" : ""}`}
            onClick={() => setActiveTab("favorites")}
          >
            <i className="fas fa-heart"></i>
            <span>Favorites</span>
          </div>

          <div
            className={`menu-item ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => setActiveTab("messages")}
          >
            <i className="fas fa-envelope"></i>
            <span>Messages</span>
          </div>

          <div
            className={`menu-item ${activeTab === "payments" ? "active" : ""}`}
            onClick={() => setActiveTab("payments")}
          >
            <i className="fas fa-credit-card"></i>
            <span>Payments</span>
          </div>

          <div className="menu-item" onClick={() => navigate("/LandingPage")}>
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="content">{renderContent()}</div>
    </div>
  );
}