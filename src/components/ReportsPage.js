// src/pages/AdminReports.js
import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "../firebase";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Fetch users
    const usersRef = ref(database, "users");
    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loadedUsers = Object.values(data).map((u) => ({
          name: u.fullName || "No Name",
          email: u.email,
          phone: u.phone || "N/A",
        }));
        setUsers(loadedUsers);
      }
    });

    // Fetch properties
    const propertiesRef = ref(database, "properties");
    onValue(propertiesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loadedProperties = Object.values(data).map((p) => ({
          title: p.title,
          location: p.location,
          price: p.price,
        }));
        setProperties(loadedProperties);
      }
    });
  }, []);

  // ===== Toast function =====
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // ===== EXPORT FUNCTIONS =====
  const exportToPDF = (columns, rows, title) => {
    const doc = new jsPDF();
    doc.text(title, 20, 10);
    autoTable(doc, {
      head: [columns],
      body: rows,
    });
    doc.save(`${title}.pdf`);
    showToast(`${title} downloaded as PDF ✅`);
  };

  const exportToExcel = (columns, rows, title) => {
    const worksheet = XLSX.utils.json_to_sheet(
      rows.map((r) =>
        Object.fromEntries(columns.map((col, i) => [col, r[i]]))
      )
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, title);
    XLSX.writeFile(workbook, `${title}.xlsx`);
    showToast(`${title} downloaded as Excel ✅`);
  };

  // ===== CHART DATA =====
  const userChartData = users.map((u, i) => ({
    name: u.name,
    index: i + 1,
  }));

  const propertyChartData = properties.map((p, i) => ({
    name: p.title,
    price: p.price,
    index: i + 1,
  }));

  return (
    <div style={styles.container}>
      {/* Page Title */}
      <h2 style={styles.pageTitle}>📊 Reports</h2>

      {/* Top-right buttons */}
      <div style={styles.topRight}>
        {activeTab === "users" ? (
          <>
            <button
              style={styles.button}
              onClick={() =>
                exportToPDF(
                  ["Name", "Email", "Phone"],
                  users.map((u) => [u.name, u.email, u.phone]),
                  "User Report"
                )
              }
            >
              📄 Export PDF
            </button>
            <button
              style={styles.button}
              onClick={() =>
                exportToExcel(
                  ["Name", "Email", "Phone"],
                  users.map((u) => [u.name, u.email, u.phone]),
                  "User Report"
                )
              }
            >
              📊 Export Excel
            </button>
          </>
        ) : (
          <>
            <button
              style={styles.button}
              onClick={() =>
                exportToPDF(
                  ["Title", "Location", "Price"],
                  properties.map((p) => [p.title, p.location, p.price]),
                  "Property Report"
                )
              }
            >
              📄 Export PDF
            </button>
            <button
              style={styles.button}
              onClick={() =>
                exportToExcel(
                  ["Title", "Location", "Price"],
                  properties.map((p) => [p.title, p.location, p.price]),
                  "Property Report"
                )
              }
            >
              📊 Export Excel
            </button>
          </>
        )}
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={{
            ...styles.tabButton,
            background: activeTab === "users" ? "#4CAF50" : "#eee",
            color: activeTab === "users" ? "#fff" : "#333",
          }}
          onClick={() => setActiveTab("users")}
        >
          👥 User Reports
        </button>
        <button
          style={{
            ...styles.tabButton,
            background: activeTab === "properties" ? "#2196F3" : "#eee",
            color: activeTab === "properties" ? "#fff" : "#333",
          }}
          onClick={() => setActiveTab("properties")}
        >
          🏠 Property Reports
        </button>
      </div>

      {/* Content */}
      {activeTab === "users" ? (
        <>
          {/* Charts Row */}
          <div style={styles.chartsRow}>
            <div style={styles.chartBox}>
              <h4>User Registrations</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={userChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="index" fill="#4CAF50" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={styles.chartBox}>
              <h4>User Growth</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={userChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="index" stroke="#FF5722" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Table */}
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <>
          {/* Charts Row */}
          <div style={styles.chartsRow}>
            <div style={styles.chartBox}>
              <h4>Property Prices</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={propertyChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="price" fill="#2196F3" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={styles.chartBox}>
              <h4>Property Growth</h4>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={propertyChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="price" stroke="#FF9800" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Table */}
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Location</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p, i) => (
                <tr key={i}>
                  <td>{p.title}</td>
                  <td>{p.location}</td>
                  <td>{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* Toast Notification */}
      {toast && <div style={styles.toast}>{toast}</div>}
    </div>
  );
}

// ===== CSS-IN-JS =====
const styles = {
  container: { padding: "20px", background: "#f9f9f9", minHeight: "100vh" },
  pageTitle: { fontSize: "22px", marginBottom: "10px", fontWeight: "600" },
  topRight: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginBottom: "15px",
  },
  button: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    background: "#4CAF50",
    color: "#fff",
    fontWeight: "500",
  },
  tabs: { display: "flex", gap: "10px", marginBottom: "15px" },
  tabButton: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
  chartsRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px",
  },
  chartBox: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    borderRadius: "10px",
    overflow: "hidden",
  },
  th: { background: "#4CAF50", color: "#fff", padding: "10px" },
  td: { padding: "10px", borderBottom: "1px solid #ddd" },
  toast: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#333",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    fontSize: "14px",
    animation: "fadeInOut 3s",
  },
};