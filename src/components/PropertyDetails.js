// src/PropertyDetails.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { database } from "../firebase";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [similarProperties, setSimilarProperties] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch property by ID
  useEffect(() => {
    const propertyRef = ref(database, `properties/${id}`);
    onValue(propertyRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setProperty(data);
    });
  }, [id]);

  // Auto-slide images every 3s
  useEffect(() => {
    if (property?.images && property.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % property.images.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [property]);

  // Fetch Similar Properties (same house type only)
  useEffect(() => {
    if (property?.type) {
      const propertiesRef = ref(database, "properties");
      onValue(propertiesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          let filtered = Object.entries(data)
            .filter(([key]) => key !== id) // exclude current property
            .map(([key, item]) => ({ id: key, ...item }))
            .filter((item) => item.type === property.type); // filter by same type
          setSimilarProperties(filtered);
        }
      });
    }
  }, [property, id]);

  if (!property) {
    return <p style={{ textAlign: "center", marginTop: "20px" }}>Loading...</p>;
  }

  const images = property.images || [property.image || "https://via.placeholder.com/600x400"];

  return (
    <div>
      <div className="details-container">
        <style>{`
          .details-container {
            max-width: 1200px;
            margin: 100px auto;
            padding: 20px;
            background: #fff;
            border-radius: 16px;
            box-shadow: 0 6px 18px rgba(0,0,0,0.1);
            display: flex;
            gap: 30px;
            animation: fadeIn 0.8s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .image-section { flex: 1; position: relative; overflow: hidden; border-radius: 12px; }
          .image-section img {
            width: 100%;
            height: 400px;
            object-fit: cover;
            border-radius: 12px;
            transition: opacity 0.6s ease-in-out;
          }
          .nav-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(0,0,0,0.5);
            color: white;
            border: none;
            padding: 10px;
            cursor: pointer;
            border-radius: 50%;
          }
          .prev { left: 10px; }
          .next { right: 10px; }
          .dots {
            position: absolute;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 6px;
          }
          .dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: rgba(255,255,255,0.6);
            cursor: pointer;
          }
          .dot.active { background: #007bff; }

          .info-section { flex: 1.2; display: flex; flex-direction: column; }
          .info-section h2 {
            margin-bottom: 15px;
            font-size: 28px;
            font-weight: 700;
            background: linear-gradient(90deg, #007bff, #00c6ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .info { margin: 6px 0; font-size: 16px; color: #333; }
          .info b { color: #007bff; }
          .btn-container { display: flex; gap: 15px; margin-top: 25px; }
          .back-btn, .book-btn {
            flex: 1; padding: 12px 20px; font-size: 16px; border: none;
            border-radius: 8px; cursor: pointer; transition: 0.3s;
          }
          .back-btn { background: #6c757d; color: white; }
          .back-btn:hover { background: #5a6268; }
          .book-btn {
            background: linear-gradient(90deg, #007bff, #00c6ff);
            color: white; font-weight: bold;
          }
          .book-btn:hover {
            background: linear-gradient(90deg, #0056b3, #0096d6);
          }

          /* Similar properties */
          .similar-container {
            max-width: 1200px;
            margin: 40px auto;
            padding: 20px;
          }
          .similar-container h3 {
            font-size: 22px;
            margin-bottom: 20px;
            color: #333;
          }
          .similar-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 20px;
          }
          .similar-card {
            background: #fff;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            overflow: hidden;
            transition: transform 0.3s;
          }
          .similar-card:hover { transform: translateY(-5px); }
          .similar-card img {
            width: 100%;
            height: 180px;
            object-fit: cover;
          }
          .similar-info {
            padding: 12px;
          }
          .similar-info h4 {
            font-size: 18px;
            margin-bottom: 8px;
            color: #007bff;
          }
          .similar-info p {
            font-size: 14px;
            color: #555;
            margin: 4px 0;
          }
          .view-btn {
            margin-top: 10px;
            background: #007bff;
            color: white;
            border: none;
            padding: 8px 12px;
            border-radius: 6px;
            cursor: pointer;
          }
          .view-btn:hover {
            background: #0056b3;
          }
        `}</style>

        {/* Left Image Carousel */}
        <div className="image-section">
          <img src={images[currentIndex]} alt="property" />
          {images.length > 1 && (
            <>
              <button
                className="nav-btn prev"
                onClick={() => setCurrentIndex((currentIndex - 1 + images.length) % images.length)}
              >
                ❮
              </button>
              <button
                className="nav-btn next"
                onClick={() => setCurrentIndex((currentIndex + 1) % images.length)}
              >
                ❯
              </button>
              <div className="dots">
                {images.map((_, idx) => (
                  <div
                    key={idx}
                    className={`dot ${idx === currentIndex ? "active" : ""}`}
                    onClick={() => setCurrentIndex(idx)}
                  ></div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right Info */}
        <div className="info-section">
          <h2>{property.title}</h2>
          <p className="info"><b>Price:</b> Rs.{property.monthlyRent}/Month</p>
          <p className="info"><b>Type:</b> {property.type}</p>
          <p className="info"><b>Bedrooms:</b> {property.bedrooms || "N/A"}</p>
          <p className="info"><b>Bathrooms:</b> {property.bathrooms || "N/A"}</p>
          <p className="info"><b>Area:</b> {property.area || "N/A"} ft²</p>
          <p className="info"><b>Location:</b> {property.location}</p>
          <p className="info"><b>Description:</b> {property.description || "No description available."}</p>
          <p className="info"><b>Owner:</b> {property.owner} | 📞 {property.contact}</p>

          <div className="btn-container">
            <button className="back-btn" onClick={() => navigate("/BrowseProperties")}>⬅ Back</button>
            <button
  className="book-btn"
  onClick={() => {
    localStorage.setItem("selectedProperty", JSON.stringify(property));
    navigate("/Login?redirect=BookingForm"); // 🔹 store redirect info
  }}
>
  Book Now
</button>

          </div>
        </div>
      </div>

      {/* Similar Properties Section */}
      {similarProperties.length > 0 && (
        <div className="similar-container">
          <h3>Similar Properties</h3>
          <div className="similar-grid">
            {similarProperties.map((item) => (
              <div key={item.id} className="similar-card">
                <img src={item.image || "https://via.placeholder.com/400"} alt={item.title} />
                <div className="similar-info">
                  <h4>{item.title}</h4>
                  <p>Rs.{item.monthlyRent}/Month</p>
                  <p>{item.type} • {item.location}</p>
                  <button className="view-btn" onClick={() => navigate(`/property/${item.id}`)}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}