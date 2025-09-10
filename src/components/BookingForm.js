// src/pages/BookingForm.js
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ref, push } from "firebase/database";
import { database, auth } from "../firebase";

export default function BookingForm() {
  const location = useLocation();
  const navigate = useNavigate();

  let property = location.state;
  if (!property) {
    const saved = localStorage.getItem("selectedProperty");
    if (saved) property = JSON.parse(saved);
  }

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    idProofType: "",
    idProofNumber: "",
    moveInDate: "",
    Duration: "",
    occupants: "",
    message: "",
  });

  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!property) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>❌ No property selected for booking.</p>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      const user = auth.currentUser;
      if (!user) {
        setMessage("⚠️ You must be logged in to book.");
        setSubmitting(false);
        return;
      }

      // Safe property fields with defaults
      const bookingData = {
        userId: user.uid,
        propertyId: property.id || property.key || "unknown",
        propertyTitle: property.title || "Untitled Property",
        propertyImage: property.image || property.img || "https://via.placeholder.com/400",
        propertyLocation: property.location || "Unknown Location",
        propertyRent: property.monthlyRent || property.rent || 0,
        ...formData,
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      await push(ref(database, "bookings"), bookingData);

      setMessage("✅ Booking confirmed successfully! Redirecting...");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        idProofType: "",
        idProofNumber: "",
        moveInDate: "",
        Duration: "",
        occupants: "",
        message: "",
      });

      setTimeout(() => navigate("/UserDashboard"), 2000);
    } catch (error) {
      console.error("Booking error:", error);
      setMessage("❌ Failed to confirm booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => navigate("/BrowseProperties");

  return (
    <div className="booking-container">
      <h2>📑 Book Property</h2>

      <div className="property-info">
        <p><b>🏡 {property.title || "Untitled Property"}</b> — Rs.{property.monthlyRent || 0}/Month</p>
        <p>📍 {property.location || "Unknown Location"}</p>
        <img src={property.image || property.img || "https://via.placeholder.com/400"} alt={property.title} />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* Form fields */}
          {Object.keys(formData).map((key) => {
            if (key === "message") {
              return (
                <div className="form-group" style={{ gridColumn: "span 2" }} key={key}>
                  <label>Message / Special Request</label>
                  <textarea name={key} rows="3" value={formData[key]} onChange={handleChange} />
                </div>
              );
            }
            if (key === "idProofType") {
              return (
                <div className="form-group" key={key}>
                  <label>ID Proof Type</label>
                  <select name={key} value={formData[key]} onChange={handleChange} required>
                    <option value="">-- Select ID Proof --</option>
                    <option value="Aadhar">Aadhar Card</option>
                    <option value="PAN">PAN Card</option>
                    <option value="VoterID">Voter ID</option>
                  </select>
                </div>
              );
            }
            return (
              <div className="form-group" key={key}>
                <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
                <input
                  type={key === "email" ? "email" : key === "phone" || key === "occupants" ? "number" : "text"}
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  required={key !== "message"}
                />
              </div>
            );
          })}
        </div>

        <div className="btn-group">
          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? "⏳ Booking..." : "✅ Confirm Booking"}
          </button>
          <button type="button" className="cancel-btn" onClick={handleCancel} disabled={submitting}>
            ❌ Cancel
          </button>
        </div>

        {message && <p className="booking-message">{message}</p>}
      </form>

      <style>{`
        .booking-container { max-width: 750px; margin: 40px auto; padding: 25px; background: linear-gradient(135deg, #fff, #f9f9f9); border-radius: 16px; box-shadow: 0 6px 18px rgba(0,0,0,0.12); animation: fadeIn 1s ease-in-out; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        h2 { text-align: center; color: #007bff; margin-bottom: 15px; }
        .property-info { text-align: center; margin-bottom: 15px; }
        .property-info img { width: 300px; border-radius: 12px; margin-top: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .form-group { display: flex; flex-direction: column; }
        .form-group label { font-weight: 600; margin-bottom: 5px; }
        .form-group input, .form-group select, .form-group textarea { padding: 10px; border: 1px solid #ccc; border-radius: 8px; transition: all 0.3s ease; }
        .form-group input:hover, .form-group select:hover, .form-group textarea:hover { background: #f0f8ff; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #007bff; box-shadow: 0 0 6px rgba(0,123,255,0.5); outline: none; }
        textarea { resize: vertical; }
        .btn-group { display: flex; justify-content: space-between; gap: 12px; margin-top: 18px; }
        .submit-btn, .cancel-btn { flex: 1; padding: 12px 16px; border: none; border-radius: 10px; cursor: pointer; font-size: 16px; font-weight: bold; transition: 0.3s; }
        .submit-btn { background: #28a745; color: white; }
        .submit-btn:hover { background: #218838; transform: scale(1.05); }
        .cancel-btn { background: #dc3545; color: white; }
        .cancel-btn:hover { background: #c82333; transform: scale(1.05); }
        .submit-btn[disabled], .cancel-btn[disabled] { opacity: 0.6; cursor: not-allowed; }
        .booking-message { margin-top: 15px; text-align: center; font-weight: bold; color: #333; }
      `}</style>
    </div>
  );
}