// src/pages/UserBookingsSquare.js
import React, { useEffect, useState } from "react";
import { ref, onValue, update } from "firebase/database";
import { database, auth } from "../firebase";

export default function MyBookingsSquare() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ message: "", type: "" });

  const userId = auth.currentUser ? auth.currentUser.uid : null;

  useEffect(() => {
    if (!userId) { setLoading(false); return; }

    const bookingsRef = ref(database, "bookings");
    const unsubscribe = onValue(bookingsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const userBookings = Object.entries(data)
          .filter(([id, booking]) => booking.userId === userId)
          .map(([id, booking]) => ({ id, ...booking }));
        setBookings(userBookings.reverse());
      } else {
        setBookings([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2500);
  };

  const handleCancel = (id) => {
    update(ref(database, "bookings/" + id), { status: "Cancelled" })
      .then(() => showToast("❌ Booking Cancelled", "error"))
      .catch(() => showToast("❌ Failed to cancel booking", "error"));
  };

  if (!userId) return <p style={{ textAlign: "center" }}>⚠️ You must be logged in to see your bookings.</p>;
  if (loading) return <p style={{ textAlign: "center" }}>⏳ Loading your bookings...</p>;
  if (bookings.length === 0) return <p style={{ textAlign: "center" }}>📭 You have no bookings yet.</p>;

  return (
    <div className="user-bookings-container">
      <h2>📋 My Bookings</h2>
      <div className="bookings-grid">
        {bookings.map((b) => (
          <div className={`booking-card status-${b.status.toLowerCase()}`} key={b.id}>
            <img src={b.propertyImage || "https://via.placeholder.com/200"} alt={b.propertyTitle} />
            <div className="card-content">
              <h3>{b.propertyTitle}</h3>
              <p>📍 {b.propertyLocation}</p>
              <p>💰 Rs.{b.propertyRent}/mo | ⏳ {b.Duration}m | 👤 {b.occupants}</p>
              <p>📅 {b.moveInDate}</p>
              {b.message && <p>📝 {b.message}</p>}
              <p>📌 Status: <b>{b.status}</b></p>
              {b.status === "Pending" && (
                <button className="cancel-btn" onClick={() => handleCancel(b.id)}>❌ Cancel</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {toast.message && (
        <div className={`custom-toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      <style>{`
        .user-bookings-container { max-width: 1000px; margin: 30px auto; padding: 20px; }
        h2 { text-align: center; color: #007bff; margin-bottom: 25px; }
        .bookings-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 15px; }
        .booking-card { background: #fff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); overflow: hidden; display: flex; flex-direction: column; transition: transform 0.3s; }
        .booking-card:hover { transform: translateY(-3px); }
        .booking-card img { width: 100%; height: 220px; object-fit: cover; }
        .card-content { padding: 10px; font-size: 14px; display: flex; flex-direction: column; gap: 3px; }
        .card-content h3 { margin: 0; font-size: 16px; color: #007bff; }
        .cancel-btn { margin-top: 4px; padding: 5px 8px; border: none; border-radius: 6px; background: #dc3545; color: white; cursor: pointer; font-weight: bold; font-size: 13px; align-self: flex-start; }
        .cancel-btn:hover { background: #c82333; }

        /* Status colors */
        .status-pending { border-left: 4px solid #ffc107; }
        .status-approved { border-left: 4px solid #28a745; }
        .status-rejected { border-left: 4px solid #dc3545; }
        .status-cancelled { border-left: 4px solid #6c757d; opacity: 0.8; }

        /* Custom toast */
        .custom-toast { position: fixed; top: 20px; right: 20px; padding: 10px 14px; border-radius: 8px; color: #fff; font-weight: bold; box-shadow: 0 4px 12px rgba(0,0,0,0.2); z-index: 999; animation: fadeInOut 2.5s forwards; font-size: 14px; }
        .custom-toast.success { background: #28a745; }
        .custom-toast.error { background: #dc3545; }
        @keyframes fadeInOut { 0% { opacity: 0; transform: translateY(-20px); } 10% { opacity: 1; transform: translateY(0); } 90% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-20px); } }

        @media(max-width: 600px){
          .bookings-grid { grid-template-columns: 1fr; }
          .booking-card img { height: 180px; }
        }
      `}</style>
    </div>
  );
}