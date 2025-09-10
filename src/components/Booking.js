// src/BookingForm.js
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ref, push } from "firebase/database";
import { ref as storageRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { database, storage } from "../firebase";

export default function Booking() {
  const { state: property } = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    idProofType: "",
    moveInDate: "",
    duration: "",
    occupants: "",
    message: "",
  });
  const [idFile, setIdFile] = useState(null);

  if (!property) return <p>❌ No property selected for booking.</p>;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleFileChange = (e) => {
    setIdFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let fileUrl = "";
      if (idFile) {
        const fileRef = storageRef(storage, `idProofs/${Date.now()}_${idFile.name}`);
        await uploadBytes(fileRef, idFile);
        fileUrl = await getDownloadURL(fileRef);
      }

      await push(ref(database, "bookings"), {
        propertyId: property.id,
        propertyTitle: property.title,
        monthlyRent: property.monthlyRent,
        location: property.location,
        image: property.image,
        ...formData,
        idProofUrl: fileUrl,
        createdAt: new Date().toISOString(),
      });

      alert(`✅ Booking request submitted for ${property.title}`);
      navigate("/browse");
    } catch (error) {
      console.error("Error booking property:", error);
      alert("❌ Failed to submit booking. Try again.");
    }
  };

  const handleCancel = () => {
    navigate("/browse");
  };

  return (
    <div className="booking-container">
      <style>{`
        .booking-container {
          max-width: 700px;
          margin: 40px auto;
          padding: 20px;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
          animation: fadeIn 0.8s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        h2 { text-align: center; color: #007bff; margin-bottom: 15px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .grid-full { grid-column: span 2; }
        .form-input, select, textarea {
          width: 100%; padding: 10px;
          border: 1px solid #ccc; border-radius: 10px;
        }
        .form-input:focus, select:focus, textarea:focus {
          border-color: #007bff; box-shadow: 0 0 6px rgba(0,123,255,0.5); outline: none;
        }
        .btn-group { display: flex; justify-content: space-between; gap: 10px; margin-top: 20px; }
        .btn { flex: 1; padding: 12px; border: none; border-radius: 10px;
          font-size: 15px; font-weight: bold; cursor: pointer; transition: 0.3s; }
        .btn-confirm { background: #28a745; color: white; }
        .btn-confirm:hover { background: #218838; transform: scale(1.05); }
        .btn-cancel { background: #dc3545; color: white; }
        .btn-cancel:hover { background: #c82333; transform: scale(1.05); }
      `}</style>

      <h2>📑 Book Property</h2>
      <p><b>🏡 {property.title}</b> — Rs.{property.monthlyRent}/Month</p>
      <p>📍 {property.location}</p>

      <form onSubmit={handleSubmit} className="grid">
        <input className="form-input" type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input className="form-input" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />

        <input className="form-input" type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
        <input className="form-input" type="text" name="address" placeholder="Current Address" value={formData.address} onChange={handleChange} required />

        <select name="idProofType" className="form-input" value={formData.idProofType} onChange={handleChange} required>
          <option value="">Select ID Proof</option>
          <option value="Aadhar Card">Aadhar Card</option>
          <option value="Passport">Passport</option>
          <option value="Driving License">Driving License</option>
          <option value="Voter ID">Voter ID</option>
        </select>
        <input className="form-input" type="file" accept="image/*,.pdf" onChange={handleFileChange} required />

        <input className="form-input" type="date" name="moveInDate" value={formData.moveInDate} onChange={handleChange} required />
        <input className="form-input" type="number" name="duration" min="1" placeholder="Duration (months)" value={formData.duration} onChange={handleChange} required />

        <input className="form-input" type="number" name="occupants" min="1" placeholder="No. of Occupants" value={formData.occupants} onChange={handleChange} required />
        <textarea className="form-input grid-full" name="message" rows="2" placeholder="Message / Special Request (optional)" value={formData.message} onChange={handleChange} />

        <div className="btn-group grid-full">
          <button type="submit" className="btn btn-confirm">✅ Confirm</button>
          <button type="button" className="btn btn-cancel" onClick={handleCancel}>❌ Cancel</button>
        </div>
      </form>
    </div>
  );
}