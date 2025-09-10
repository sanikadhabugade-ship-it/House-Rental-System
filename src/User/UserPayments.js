// src/User/UserPayments.js
import React, { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { getAuth } from "firebase/auth";
import { database } from "../firebase"; // adjust path if needed

export default function UserPayments() {
  const [payments, setPayments] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const currentUser = auth.currentUser;
    if (!currentUser) return;
    setUser(currentUser);

    // Fetch only this user's payments
    const paymentsRef = ref(database, "payments");
    onValue(paymentsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const userPayments = Object.entries(data)
          .map(([id, details]) => ({ txnId: id, ...details }))
          .filter((p) => p.userId === currentUser.uid); // filter by uid
        setPayments(userPayments);
      }
    });
  }, []);

  const downloadInvoice = (txnId) => {
    alert(`Downloading invoice for ${txnId}...`);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.pageTitle}>💰 My Payments</h2>

      {payments.length === 0 ? (
        <p style={styles.noData}>No payments found.</p>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Txn ID</th>
                <th style={styles.th}>Booking ID</th>
                <th style={styles.th}>Amount</th>
                <th style={styles.th}>Method</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Date</th>
                <th style={styles.th}>Invoice</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.txnId}>
                  <td style={styles.td}>{p.txnId}</td>
                  <td style={styles.td}>{p.bookingId}</td>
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
                      style={styles.blueBtn}
                      onClick={() => downloadInvoice(p.txnId)}
                    >
                      📄 Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* Internal CSS */
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Segoe UI, Tahoma, sans-serif",
    background: "#f9fafc",
    minHeight: "100vh",
  },
  pageTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#222",
  },
  noData: {
    color: "#888",
    fontStyle: "italic",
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
    background: "#f1f3f5",
    fontWeight: "600",
    color: "#333",
  },
  td: {
    padding: "12px",
    textAlign: "center",
    borderBottom: "1px solid #eee",
  },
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
  refunded: {
    background: "#d1ecf1",
    color: "#0c5460",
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