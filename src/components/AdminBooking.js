// src/pages/AdminBookings.js
import React, { useEffect, useState } from "react";
import { ref, onValue, update } from "firebase/database";
import { database } from "../firebase";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: "", type: "" });

  // Fetch bookings from Firebase
  useEffect(() => {
    const bookingsRef = ref(database, "bookings");
    const unsubscribe = onValue(bookingsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const bookingsArray = Object.entries(data).map(([id, booking]) => ({
          id,
          ...booking,
        }));
        setBookings(bookingsArray.reverse()); // latest first
      } else {
        setBookings([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Show custom toast
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2500);
  };

  // Approve booking
  const handleApprove = (id) => {
    update(ref(database, "bookings/" + id), { status: "Approved" })
      .then(() => showToast("✅ Booking Approved!", "success"))
      .catch(() => showToast("❌ Failed to approve booking", "error"));
  };

  // Reject booking
  const handleReject = (id) => {
    update(ref(database, "bookings/" + id), { status: "Rejected" })
      .then(() => showToast("❌ Booking Rejected!", "error"))
      .catch(() => showToast("❌ Failed to reject booking", "error"));
  };

  if (loading) return <p style={{ textAlign: "center" }}>⏳ Loading bookings...</p>;
  if (bookings.length === 0) return <p style={{ textAlign: "center" }}>📭 No bookings found.</p>;

  return (
    <div className="admin-bookings-container">
      <h2>📋 Booking Management</h2>

      <table className="bookings-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Property</th>
            <th>Location</th>
            <th>Move-in</th>
            <th>Duration</th>
            <th>Occupants</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id} className={`status-${b.status.toLowerCase()}`}>
              <td>{b.fullName}</td>
              <td>{b.email}</td>
              <td>{b.propertyTitle}</td>
              <td>{b.propertyLocation}</td>
              <td>{b.moveInDate}</td>
              <td>{b.Duration} months</td>
              <td>{b.occupants}</td>
              <td>{b.status}</td>
              <td>
                {b.status === "Pending" ? (
                  <>
                    <button className="approve-btn" onClick={() => handleApprove(b.id)}>✅ Approve</button>
                    <button className="reject-btn" onClick={() => handleReject(b.id)}>❌ Reject</button>
                  </>
                ) : (
                  <span>—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Custom Toast */}
      {toast.message && (
        <div className={`custom-toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      <style>{`
        .admin-bookings-container { max-width: 1200px; margin: 30px auto; padding: 20px; background: #f9f9f9; border-radius: 12px; box-shadow: 0 6px 18px rgba(0,0,0,0.1); position: relative; }
        h2 { text-align: center; color: #007bff; margin-bottom: 20px; }
        .bookings-table { width: 100%; border-collapse: collapse; }
        .bookings-table th, .bookings-table td { padding: 10px 12px; border: 1px solid #ddd; text-align: center; }
        .bookings-table th { background: #007bff; color: #fff; }
        .approve-btn, .reject-btn { margin: 2px; padding: 6px 10px; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }
        .approve-btn { background: #28a745; color: #fff; }
        .approve-btn:hover { background: #218838; }
        .reject-btn { background: #dc3545; color: #fff; }
        .reject-btn:hover { background: #c82333; }
        .status-pending { background: #fff3cd; }
        .status-approved { background: #d4edda; }
        .status-rejected { background: #f8d7da; }

        /* Custom toast styles */
        .custom-toast {
          position: fixed;
          top: 20px;
          right: 20px;
          padding: 12px 18px;
          border-radius: 8px;
          color: #fff;
          font-weight: bold;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          z-index: 999;
          animation: fadeInOut 2.5s forwards;
        }
        .custom-toast.success { background: #28a745; }
        .custom-toast.error { background: #dc3545; }

        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(-20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-20px); }
        }

        @media(max-width: 900px){
          .bookings-table th, .bookings-table td { font-size: 14px; padding: 6px 8px; }
          .approve-btn, .reject-btn { padding: 4px 6px; font-size: 12px; }
        }
      `}</style>
    </div>
  );
}