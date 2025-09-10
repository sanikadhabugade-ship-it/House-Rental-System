// src/user/Dashboard.js
import React, { useEffect, useState } from "react";
import { auth, database } from "../firebase";
import { ref, onValue } from "firebase/database";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell,
  BarChart, Bar
} from "recharts";

export default function Dashboard() {
  const [userName, setUserName] = useState("User");

  // ✅ Fetch fullname from database
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const userRef = ref(database, `users/${user.uid}/fullName`);
    onValue(userRef, (snapshot) => {
      const name = snapshot.val();
      setUserName(name || "User");
    });
  }, []);

  // Dummy Data
  const paymentData = [
    { month: "Jan", amount: 4000 },
    { month: "Feb", amount: 3000 },
    { month: "Mar", amount: 5000 },
    { month: "Apr", amount: 2780 },
    { month: "May", amount: 6000 },
  ];

  const bookingData = [
    { name: "Completed", value: 8 },
    { name: "Upcoming", value: 3 },
    { name: "Cancelled", value: 2 },
  ];
  const COLORS = ["#4CAF50", "#FFC107", "#F44336"];

  const barData = [
    { city: "Pune", bookings: 6 },
    { city: "Mumbai", bookings: 4 },
    { city: "Delhi", bookings: 3 },
    { city: "Bangalore", bookings: 5 },
  ];

  return (
    <div style={styles.container}>
      {/* Welcome */}
      <div style={styles.welcome}>
        <h1 style={styles.title}>Welcome, {userName} 👋</h1>
        <p style={styles.subtitle}>Here’s your personalized dashboard overview</p>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        <div style={{ ...styles.card, background: "#FFEBEE" }}>
          <h3>📅 Bookings</h3>
          <p style={styles.cardValue}>12</p>
        </div>
        <div style={{ ...styles.card, background: "#E8F5E9" }}>
          <h3>❤️ Favorites</h3>
          <p style={styles.cardValue}>8</p>
        </div>
        <div style={{ ...styles.card, background: "#E3F2FD" }}>
          <h3>💳 Payments</h3>
          <p style={styles.cardValue}>₹52,000</p>
        </div>
      </div>

      {/* Charts */}
      <div style={styles.chartsRow}>
        {/* Line Chart */}
        <div style={styles.chartCard}>
          <h3>Payment Trend</h3>
          <LineChart width={300} height={200} data={paymentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="amount" stroke="#4CAF50" strokeWidth={2} />
          </LineChart>
        </div>

        {/* Pie Chart */}
        <div style={styles.chartCard}>
          <h3>Bookings Status</h3>
          <PieChart width={300} height={200}>
            <Pie
              data={bookingData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={70}
              label
            >
              {bookingData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </div>

        {/* Bar Chart */}
        <div style={styles.chartCard}>
          <h3>Bookings by City</h3>
          <BarChart width={300} height={200} data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="city" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="bookings" fill="#2196F3" />
          </BarChart>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <h3>Quick Actions ⚡</h3>
        <button style={styles.button}>🔍 Insights</button>
        <button style={styles.button}>⏰ Reminders</button>
        <button style={styles.button}>🌙 Dark Mode</button>
      </div>

      {/* Recent Activity */}
      <div style={styles.activity}>
        <h3>Recent Activity 📋</h3>
        <ul>
          <li>✅ Booked 2 BHK in Pune</li>
          <li>❤️ Added 3 properties to favorites</li>
          <li>💳 Payment of ₹15,000 successful</li>
        </ul>
      </div>
    </div>
  );
}

// ✅ Internal CSS
const styles = {
  container: { padding: "20px", fontFamily: "Arial, sans-serif" },
  welcome: { marginBottom: "20px" },
  title: { fontSize: "28px", margin: "0" },
  subtitle: { color: "#555" },

  statsRow: { display: "flex", gap: "15px", marginBottom: "20px" },
  card: {
    flex: 1,
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  cardValue: { fontSize: "22px", fontWeight: "bold" },

  chartsRow: { display: "flex", gap: "20px", marginBottom: "20px" },
  chartCard: {
    flex: 1,
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    background: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },

  quickActions: {
    padding: "15px",
    background: "#F9F9F9",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  button: {
    margin: "5px",
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#2196F3",
    color: "white",
    fontWeight: "bold",
  },

  activity: {
    padding: "15px",
    background: "#FFF8E1",
    borderRadius: "10px",
  },
};