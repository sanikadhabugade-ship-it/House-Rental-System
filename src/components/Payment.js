// src/Admin/Payments.js
import React, { useEffect, useState } from "react";
import { ref, onValue, update } from "firebase/database";
import { database } from "../firebase"; // adjust path if needed

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    thisMonth: 0,
    pending: 0,
    refunds: 0,
  });

  // Fetch payments & calculate stats
  useEffect(() => {
    const paymentsRef = ref(database, "payments");
    onValue(paymentsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loadedPayments = Object.entries(data).map(([id, details]) => ({
          txnId: id,
          ...details,
        }));
        setPayments(loadedPayments);

        // Calculate stats
        let total = 0,
          monthTotal = 0,
          pending = 0,
          refunds = 0;
        const currentMonth = new Date().getMonth();
        const currentYear = new Date().getFullYear();

        loadedPayments.forEach((p) => {
          const amount = Number(p.amount) || 0;
          if (p.status === "Success") {
            total += amount;
            const date = new Date(p.date);
            if (
              date.getMonth() === currentMonth &&
              date.getFullYear() === currentYear
            ) {
              monthTotal += amount;
            }
          }
          if (p.status === "Pending") pending += amount;
          if (p.status === "Refunded") refunds += amount;
        });

        setStats({
          totalRevenue: total,
          thisMonth: monthTotal,
          pending: pending,
          refunds: refunds,
        });
      }
    });
  }, []);

  // Action handlers
  const markAsPaid = (txnId) => {
    update(ref(database, `payments/${txnId}`), { status: "Success" });
  };

  const issueRefund = (txnId) => {
    update(ref(database, `payments/${txnId}`), { status: "Refunded" });
  };

  const downloadInvoice = (txnId) => {
    alert(`Downloading invoice for ${txnId}...`);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.pageTitle}>💳 Payments Dashboard</h2>

      {/* Summary Cards */}
      <div style={styles.summaryCards}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total Revenue</h3>
          <p style={styles.cardValue}>₹ {stats.totalRevenue}</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>This Month</h3>
          <p style={styles.cardValue}>₹ {stats.thisMonth}</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Pending Payments</h3>
          <p style={styles.cardValue}>₹ {stats.pending}</p>
        </div>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Refunds</h3>
          <p style={styles.cardValue}>₹ {stats.refunds}</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Txn ID</th>
              <th style={styles.th}>Booking ID</th>
              <th style={styles.th}>Tenant</th>
              <th style={styles.th}>Owner</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Method</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.txnId} style={styles.tr}>
                <td style={styles.td}>{p.txnId}</td>
                <td style={styles.td}>{p.bookingId}</td>
                <td style={styles.td}>{p.tenant}</td>
                <td style={styles.td}>{p.owner}</td>
                <td style={styles.td}>₹ {p.amount}</td>
                <td style={styles.td}>{p.method}</td>
                <td
                  style={{
                    ...styles.td,
                    ...(p.status === "Success"
                      ? styles.success
                      : p.status === "Pending"
                      ? styles.pending
                      : p.status === "Refunded"
                      ? styles.refunded
                      : styles.failed),
                  }}
                >
                  {p.status}
                </td>
                <td style={styles.td}>{p.date}</td>
                <td style={styles.td}>
                  <button
                    style={styles.greenBtn}
                    onClick={() => markAsPaid(p.txnId)}
                  >
                    ✔ Paid
                  </button>
                  <button
                    style={styles.redBtn}
                    onClick={() => issueRefund(p.txnId)}
                  >
                    ↩ Refund
                  </button>
                  <button
                    style={styles.blueBtn}
                    onClick={() => downloadInvoice(p.txnId)}
                  >
                    📄 Invoice
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* Internal CSS */
const styles = {
  container: {
    padding: "25px",
    fontFamily: "Segoe UI, Tahoma, sans-serif",
    background: "#f4f6f9",
    minHeight: "100vh",
  },
  pageTitle: {
    fontSize: "26px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#222",
  },
  summaryCards: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "18px",
    marginBottom: "25px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    textAlign: "center",
  },
  cardTitle: {
    marginBottom: "8px",
    fontSize: "15px",
    color: "#666",
  },
  cardValue: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#111",
  },
  tableWrapper: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    padding: "12px",
    textAlign: "center",
    background: "#f8f9fa",
    fontWeight: "600",
    color: "#333",
  },
  td: {
    padding: "12px",
    textAlign: "center",
    borderBottom: "1px solid #eee",
  },
  tr: { transition: "0.2s" },
  success: {
    background: "#d4edda",
    color: "#155724",
    borderRadius: "12px",
    fontWeight: "600",
    padding: "4px 8px",
  },
  pending: {
    background: "#fff3cd",
    color: "#856404",
    borderRadius: "12px",
    fontWeight: "600",
    padding: "4px 8px",
  },
  failed: {
    background: "#f8d7da",
    color: "#721c24",
    borderRadius: "12px",
    fontWeight: "600",
    padding: "4px 8px",
  },
  refunded: {
    background: "#d1ecf1",
    color: "#0c5460",
    borderRadius: "12px",
    fontWeight: "600",
    padding: "4px 8px",
  },
  /* Action buttons */
  greenBtn: {
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    margin: "0 3px",
    cursor: "pointer",
  },
  redBtn: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    margin: "0 3px",
    cursor: "pointer",
  },
  blueBtn: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    margin: "0 3px",
    cursor: "pointer",
  },
};