// src/AddPropertyForm.js
import React, { useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { database } from "../firebase";

export default function AddPropertyForm() {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    owner: "",
    contact: "",
    monthlyRent: "",
    type: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    images: ["", "", "", ""],
    description: "",
    date: "",
  });

  const [properties, setProperties] = useState([]);
  const [toast, setToast] = useState({ message: "", type: "" });

  useEffect(() => {
    const propertyRef = ref(database, "properties");
    onValue(propertyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const propertyArray = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        setProperties(propertyArray);
      } else {
        setProperties([]);
      }
    });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const propertyRef = ref(database, "properties");

    const today = new Date();
    const finalData = {
      ...formData,
      date: formData.date || today.toISOString().split("T")[0],
      timestamp: today.toISOString(),
    };

    push(propertyRef, finalData)
      .then(() => {
        setToast({ message: "✅ Property added successfully!", type: "success" });
        setFormData({
          title: "",
          location: "",
          owner: "",
          contact: "",
          monthlyRent: "",
          type: "",
          bedrooms: "",
          bathrooms: "",
          area: "",
          images: ["", "", "", ""],
          description: "",
          date: "",
        });
        setTimeout(() => setToast({ message: "", type: "" }), 3000);
      })
      .catch(() => {
        setToast({ message: "❌ Failed to add property!", type: "error" });
        setTimeout(() => setToast({ message: "", type: "" }), 3000);
      });
  };

  return (
    <div>
      <style>{`
        /* ✅ Toast Styles */
        .toast {
          position: fixed;
          top: 15px;
          left: 50%;
          transform: translateX(-50%);
          padding: 12px 20px;
          border-radius: 8px;
          font-weight: 600;
          color: #fff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          z-index: 1000;
          animation: slideDown 0.4s ease;
        }
        .toast.success { background: #28a745; }
        .toast.error { background: #dc3545; }
        @keyframes slideDown {
          from { opacity: 0; transform: translate(-50%, -20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }

        /* ✅ Form Styles */
        .form-container {
          max-width: 1100px;
          margin: 30px auto;
          background: #fff;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .form-container h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #333;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
        }
        .form-grid input,
        .form-grid select,
        .form-grid textarea {
          width: 95%;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
        }
        .form-grid textarea {
          grid-column: span 2;
          min-height: 60px;
        }
        button {
          grid-column: span 2;
          padding: 12px;
          background: #007bff;
          border: none;
          color: #fff;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }
        button:hover {
          background: #0056b3;
        }

        /* ✅ Table Styles */
        .table-container {
          max-width: 1200px;
          margin: 40px auto;
          overflow-x: auto;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          background: #fff;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          border-radius: 8px;
          overflow: hidden;
        }
        th, td {
          padding: 10px 14px;
          text-align: left;
          border-bottom: 1px solid #eee;
        }
        th {
          background: #007bff;
          font-weight: bold;
          color: #333;
        }
        tr:hover {
          background: #f1f1f1;
        }
      `}</style>

      {/* ✅ Toast Notification */}
      {toast.message && (
        <div className={`toast ${toast.type}`}>{toast.message}</div>
      )}

      {/* ✅ Form */}
      <div className="form-container">
        <h2>➕ Add Property</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input type="text" name="title" placeholder="Property Title" value={formData.title} onChange={handleChange} required />
          <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
          <input type="text" name="owner" placeholder="Owner Name" value={formData.owner} onChange={handleChange} required />
          <input type="text" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} required />
          <input type="number" name="monthlyRent" placeholder="Monthly Rent" value={formData.monthlyRent} onChange={handleChange} required />
          <select name="type" value={formData.type} onChange={handleChange} required>
            <option value="">Property Type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="1BHK">1BHK</option>
            <option value="2BHk">2BHK</option>
          </select>
          <input type="number" name="bedrooms" placeholder="Bedrooms" value={formData.bedrooms} onChange={handleChange} required />
          <input type="number" name="bathrooms" placeholder="Bathrooms" value={formData.bathrooms} onChange={handleChange} required />
          <input type="number" name="area" placeholder="Square Feet" value={formData.area} onChange={handleChange} required />

          {formData.images.map((img, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Image URL ${index + 1}`}
              value={img}
              onChange={(e) => handleImageChange(index, e.target.value)}
              required
            />
          ))}

          <input type="date" name="date" value={formData.date} onChange={handleChange} />
          <textarea name="description" placeholder="Short Description" value={formData.description} onChange={handleChange} required />

          <button type="submit">Add Property</button>
        </form>
      </div>

      {/* ✅ Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Owner</th>
              <th>Contact</th>
              <th>Rent</th>
              <th>Type</th>
              <th>Bedrooms</th>
              <th>Bathrooms</th>
              <th>Area (sqft)</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((property) => (
              <tr key={property.id}>
                <td>{property.title}</td>
                <td>{property.location}</td>
                <td>{property.owner}</td>
                <td>{property.contact}</td>
                <td>{property.monthlyRent}</td>
                <td>{property.type}</td>
                <td>{property.bedrooms}</td>
                <td>{property.bathrooms}</td>
                <td>{property.area}</td>
                <td>{property.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}