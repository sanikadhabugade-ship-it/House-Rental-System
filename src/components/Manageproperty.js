// src/Admin/ManagePropertiesPage.js
import React, { useState, useEffect } from "react";
import { ref, push, onValue, remove } from "firebase/database";
import { database } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function ManagePropertiesPage() {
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
  const navigate = useNavigate();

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

  // Form Handlers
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

  // Delete property
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      remove(ref(database, "properties/" + id));
    }
  };

  // Edit property (redirect to edit form)
  const handleEdit = (id) => {
    navigate(`/EditProperty/${id}`);
  };

  return (
    <div className="container">
      <style>{`
        /* Toast Styles */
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
        @keyframes slideDown { from { opacity: 0; transform: translate(-50%, -20px); } to { opacity: 1; transform: translate(-50%, 0); } }

        /* Form Styles */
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
        .form-grid textarea { grid-column: span 2; min-height: 60px; }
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
        button:hover { background: #0056b3; }

        /* Table Styles */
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
          text-align: center;
          border-bottom: 1px solid #eee;
        }
        th { background: #007bff; color: #fff; }
        tr:hover { background: #f1f1f1; }

        .action-btn {
          padding: 6px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          margin: 0 5px;
        }
        .edit-btn { background: #28a745; color: white; }
        .edit-btn:hover { background: #218838; }
        .delete-btn { background: #dc3545; color: white; }
        .delete-btn:hover { background: #c82333; }
      `}</style>

      {toast.message && <div className={`toast ${toast.type}`}>{toast.message}</div>}

      {/* Add Property Form */}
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
            <option value="2BHK">2BHK</option>
          </select>
          <input type="number" name="bedrooms" placeholder="Bedrooms" value={formData.bedrooms} onChange={handleChange} required />
          <input type="number" name="bathrooms" placeholder="Bathrooms" value={formData.bathrooms} onChange={handleChange} required />
          <input type="number" name="area" placeholder="Square Feet" value={formData.area} onChange={handleChange} required />
          {formData.images.map((img, index) => (
            <input key={index} type="text" placeholder={`Image URL ${index + 1}`} value={img} onChange={(e) => handleImageChange(index, e.target.value)} required />
          ))}
          <input type="date" name="date" value={formData.date} onChange={handleChange} />
          <textarea name="description" placeholder="Short Description" value={formData.description} onChange={handleChange} required />
          <button type="submit">Add Property</button>
        </form>
      </div>

      {/* Manage Properties Table */}
      <div className="table-container">
        <h2 style={{textAlign:"center"}}>🏠 Manage Properties</h2>
        {properties.length === 0 ? (
          <p style={{ textAlign: "center" }}>No properties found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Price (Rs.)</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property) => (
                <tr key={property.id}>
                  <td>{property.title}</td>
                  <td>{property.type}</td>
                  <td>{property.monthlyRent}</td>
                  <td>{property.location}</td>
                  <td>
                    <button className="action-btn edit-btn" onClick={() => handleEdit(property.id)}>Edit</button>
                    <button className="action-btn delete-btn" onClick={() => handleDelete(property.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}