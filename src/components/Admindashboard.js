// src/pages/AdminDashboard.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AddProperty from "./Addproperty";
import ManageProperty from "./Manageproperty";
import UserManagement from "./UserManagement";
import AdminBookings from "./AdminBooking";
import AdminMessage from "./AdminMessage";
import ReportsPage from "./ReportsPage";
import Payments from "./Payment";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ref, onValue } from "firebase/database";
import { database } from "../firebase";

// Custom hook for count animation
function useCountAnimation(value, duration = 1000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = value / (duration / 20);
    const interval = setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        clearInterval(interval);
      }
      setCount(Math.floor(start));
    }, 20);
    return () => clearInterval(interval);
  }, [value, duration]);
  return count;
}

export default function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeBookings: 0,
    revenue: 0,
    pendingApprovals: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const propertiesRef = ref(database, "properties");
    onValue(propertiesRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const propertiesArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setStats((prev) => ({
          ...prev,
          totalProperties: propertiesArray.length,
          pendingApprovals: propertiesArray.filter((p) => p.status === "Pending").length,
        }));
      }
    });

    const bookingsRef = ref(database, "bookings");
    onValue(bookingsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const bookingsArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setStats((prev) => ({
          ...prev,
          activeBookings: bookingsArray.length,
          revenue: bookingsArray.reduce((sum, b) => sum + (b.amount || 0), 0),
        }));
      }
    });
  }, []);

  // Animated counters
  const totalPropertiesCount = useCountAnimation(stats.totalProperties);
  const activeBookingsCount = useCountAnimation(stats.activeBookings);
  const revenueCount = useCountAnimation(stats.revenue);
  const pendingApprovalsCount = useCountAnimation(stats.pendingApprovals);

  const chartData = [
    { name: "Properties", value: stats.totalProperties },
    { name: "Bookings", value: stats.activeBookings },
    { name: "Revenue", value: stats.revenue },
    { name: "Pending", value: stats.pendingApprovals },
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case "dashboard":
        return (
          <div>
            <h2>👋 Welcome, Admin</h2>
            <div className="stats">
              <div className="card blue">🏠 Total Properties<br /><b>{totalPropertiesCount}</b></div>
              <div className="card green">📅 Active Bookings<br /><b>{activeBookingsCount}</b></div>
              <div className="card orange">💰 Revenue This Month<br /><b>₹{revenueCount}</b></div>
              <div className="card red">⏳ Pending Approvals<br /><b>{pendingApprovalsCount}</b></div>
            </div>

            <h3>📊 Analytics Overview</h3>
            <div className="charts-container">
              <div className="chart-box">
                <ResponsiveContainer>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#42a5f5" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="chart-box">
                <ResponsiveContainer>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="value" stroke="#66bb6a" strokeWidth={3} dot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      case "addProperty": return <AddProperty />;
      case "manageProperties": return <ManageProperty />;
      case "bookingManagement": return <AdminBookings />;
      case "userManagement": return <UserManagement />;
      case "payments": return <Payments />;
      case "messages": return <AdminMessage />;
      case "reports": return <ReportsPage />;
      default: return <h2>Welcome to Admin Panel</h2>;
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

        .sidebar {
          width: 290px;
          background: linear-gradient(180deg, #6a11cb, #2575fc); /* Purple -> Blue */
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px 0;
          border-radius: 0 20px 20px 0;
          color: #fff;
          box-shadow: 4px 0 15px rgba(0,0,0,0.08);
          justify-content: space-between;
        }

        .top-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 10px;
        }

        .website-name {
          font-size: 27px;
          font-weight: bold;
          margin-bottom: 15px;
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
          margin-bottom: 3px;
        }
        .user-circle img { width: 100%; height: 100%; object-fit: cover; }

        .user-panel {
          margin-top: 10px;
          font-size: 20px;
          font-weight: bold;
          color: rgba(255, 255, 255, 0.85);
          text-align: center;
        }

        .menu-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          width: 100%;
        }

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
        .menu-item i { font-size: 20px; }
        .menu-item span { color: #fff; }
        .menu-item:hover { background: rgba(255,255,255,0.15); transform: translateX(5px); }
        .menu-item.active { background: #ff6b6b; }

        .content {
          flex: 1;
          padding: 30px 40px;
          overflow-y: auto;
          background: #f5f7fa;
        }

        .content h2 { font-size: 30px; margin-bottom: 20px; color: #1f2937; }

        .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px; }
        .card { border-radius: 16px; padding: 20px; text-align: center; font-weight: bold; color: white; box-shadow: 0 6px 20px rgba(0,0,0,0.08); transition: transform 0.3s, box-shadow 0.3s; }
        .card:hover { transform: translateY(-4px); box-shadow: 0 12px 30px rgba(0,0,0,0.12); }
        .blue { background: linear-gradient(135deg, #42a5f5, #1e88e5); }
        .green { background: linear-gradient(135deg, #66bb6a, #388e3c); }
        .orange { background: linear-gradient(135deg, #ffa726, #f57c00); }
        .red { background: linear-gradient(135deg, #ef5350, #c62828); }

        .charts-container { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .chart-box { background: white; border-radius: 15px; padding: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); height: 350px; transition: transform 0.3s; }
        .chart-box:hover { transform: scale(1.02); }

        @media (max-width: 768px) {
          .dashboard-container { flex-direction: column; }
          .sidebar { flex-direction: row; width: 100%; height: 70px; border-radius: 0; padding: 10px; overflow-x: auto; }
          .menu-item { flex: 1; justify-content: center; margin: 0 4px; font-size: 14px; }
          .top-section { display: none; }
        }
      `}</style>

      <div className="sidebar">
        <div className="top-section">
          <div className="website-name">RentEase </div>
          <div className="user-circle">A</div>
          <div className="user-panel">Admin Panel</div>
        </div>

        <div className="menu-container">
          <div className={`menu-item ${activeMenu==="dashboard"?"active":""}`} onClick={()=>setActiveMenu("dashboard")}>
            <i className="fas fa-tachometer-alt"></i><span>Dashboard</span>
          </div>
          {/* <div className={`menu-item ${activeMenu==="addProperty"?"active":""}`} onClick={()=>setActiveMenu("addProperty")}>
            <i className="fas fa-plus-circle"></i><span>Add Property</span>
          </div> */}
          <div className={`menu-item ${activeMenu==="manageProperties"?"active":""}`} onClick={()=>setActiveMenu("manageProperties")}>
            <i className="fas fa-building"></i><span>Manage Property</span>
          </div>
          <div className={`menu-item ${activeMenu==="bookingManagement"?"active":""}`} onClick={()=>setActiveMenu("bookingManagement")}>
            <i className="fas fa-calendar-alt"></i><span>Booking Management</span>
          </div>
          <div className={`menu-item ${activeMenu==="userManagement"?"active":""}`} onClick={()=>setActiveMenu("userManagement")}>
            <i className="fas fa-users"></i><span>User Management</span>
          </div>
          <div className={`menu-item ${activeMenu==="payments"?"active":""}`} onClick={()=>setActiveMenu("payments")}>
            <i className="fas fa-credit-card"></i><span>Payments</span>
          </div>
          <div className={`menu-item ${activeMenu==="messages"?"active":""}`} onClick={()=>setActiveMenu("messages")}>
            <i className="fas fa-envelope"></i><span>Messages</span>
          </div>
          <div className={`menu-item ${activeMenu==="reports"?"active":""}`} onClick={()=>setActiveMenu("reports")}>
            <i className="fas fa-chart-line"></i><span>Reports</span>
          </div>
          <div className="menu-item" style={{color:"red"}} onClick={()=>navigate("/")}>
            <i className="fas fa-sign-out-alt"></i><span>Logout</span>
          </div>
        </div>
      </div>

      <div className="content">{renderContent()}</div>
    </div>
  );
}