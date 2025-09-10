// src/Admin/EditProperty.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ref, onValue, update } from "firebase/database";
import { database } from "../firebase";

export default function EditProperty() {
  const { id } = useParams(); // property ID
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    type: "",
    monthlyRent: "",
    bedrooms: "",
    bathrooms: "",
    area: "",
    location: "",
    description: "",
    owner: "",
    contact: "",
    image1: "",
    image2: "",
    image3: "",
    image4: "",
  });

  useEffect(() => {
    const propertyRef = ref(database, "properties/" + id);
    onValue(propertyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setFormData(data);
      }
    });
  }, [id]);

  // Handle form changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Save updates
  const handleSubmit = (e) => {
    e.preventDefault();
    update(ref(database, "properties/" + id), formData)
      .then(() => {
        alert("✅ Property updated successfully!");
        navigate("/Admindashboard");
      })
      .catch((error) => {
        console.error("Error updating property:", error);
      });
  };

  return (
    <div className="edit-container">
      <style>{`
        .edit-container {
          max-width: 900px;
          margin: 30px auto;
          padding: 25px;
          background: #fff;
          border-radius: 15px;
          box-shadow: 0 6px 16px rgba(0,0,0,0.1);
        }

        h2 {
          text-align: center;
          margin-bottom: 25px;
          color: #333;
        }

        form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .full-width {
          grid-column: span 2;
        }

        input, textarea, select {
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 10px;
          font-size: 15px;
        }

        textarea {
          resize: none;
        }

        .btn {
          padding: 12px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 16px;
        }

        .btn-primary {
          background: #007bff;
          color: white;
        }
        .btn-primary:hover {
          background: #0056b3;
        }

        .btn-secondary {
          background: #6c757d;
          color: white;
        }
        .btn-secondary:hover {
          background: #545b62;
        }
      `}</style>

      <h2>✏️ Edit Property</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="🏠 Property Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        >
          <option value="">🏢 Select Type</option>
          <option value="Apartment">🏬 Apartment</option>
          <option value="House">🏡 House</option>
          <option value="Villa">🏖️ Villa</option>
          <option value="Studio">🎬 Studio</option>
        </select>
        <input
          type="number"
          name="monthlyRent"
          placeholder="💰 Monthly Rent"
          value={formData.monthlyRent}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="bedrooms"
          placeholder="🛏️ Bedrooms"
          value={formData.bedrooms}
          onChange={handleChange}
        />
        <input
          type="number"
          name="bathrooms"
          placeholder="🚿 Bathrooms"
          value={formData.bathrooms}
          onChange={handleChange}
        />
        <input
          type="text"
          name="area"
          placeholder="📐 Area (ft²)"
          value={formData.area}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="📍 Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        
        <input
          type="text"
          name="owner"
          placeholder="👤 Owner Name"
          value={formData.owner}
          onChange={handleChange}
        />
        <input
          type="text"
          name="contact"
          placeholder="📞 Contact Number"
          value={formData.contact}
          onChange={handleChange}
        />
        

        {/* Image URLs */}
        <input
          type="text"
          name="image1"
          placeholder="🖼️ Image URL 1"
          value={formData.image1}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image2"
          placeholder="🖼️ Image URL 2"
          value={formData.image2}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image3"
          placeholder="🖼️ Image URL 3"
          value={formData.image3}
          onChange={handleChange}
        />
        <input
          type="text"
          name="image4"
          placeholder="🖼️ Image URL 4"
          value={formData.image4}
          onChange={handleChange}
        />
        <textarea
          className="full-width"
          name="description"
          placeholder="📝 Description"
          rows="3"
          value={formData.description}
          onChange={handleChange}
        ></textarea>

        {/* Action Buttons */}
        <div className="full-width" style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
          <button type="submit" className="btn btn-primary">💾 Update</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate("/AdminDashboard/ManageProperty")}>
            🔙 Back
          </button>
        </div>
      </form>
    </div>
  );
}