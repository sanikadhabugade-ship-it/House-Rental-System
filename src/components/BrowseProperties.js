// src/BrowseProperties.js
import React, { useEffect, useState } from "react";
import { ref, onValue, set } from "firebase/database";
import { database } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function BrowseProperties() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState({});
  const navigate = useNavigate();

  // TODO: Replace with actual logged-in userId
  const userId = "demoUser123";

  // Load all properties
  useEffect(() => {
    const propertiesRef = ref(database, "properties");
    onValue(propertiesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const loaded = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setProperties(loaded);
      }
    });
  }, []);

  // Load wishlist of user
  useEffect(() => {
    const wishlistRef = ref(database, `wishlists/${userId}`);
    onValue(wishlistRef, (snapshot) => {
      setWishlist(snapshot.val() || {}); // default empty object for new users
    });
  }, [userId]);

  // Add/Remove from wishlist (store only true/false, not full object)
  const toggleWishlist = (property) => {
    const wishlistRef = ref(database, `wishlists/${userId}/${property.id}`);
    if (wishlist[property.id]) {
      set(wishlistRef, null); // remove
    } else {
      set(wishlistRef, true); // ✅ only store boolean true
    }
  };

  const filtered = properties.filter((p) => {
    const term = search.toLowerCase();
    return (
      p.type?.toLowerCase().includes(term) ||
      p.location?.toLowerCase().includes(term) ||
      (p.monthlyRent && p.monthlyRent.toString().includes(term))
    );
  });

  return (
    <div className="browse-container">
      <style>{`
        .browse-container { max-width: 1200px; margin: 20px auto; padding: 20px; }
        .heading { text-align: center; font-size: 40px; font-weight: 800; margin-bottom: 30px;
          background: linear-gradient(90deg, #007bff, #00c6ff); -webkit-background-clip: text;
          -webkit-text-fill-color: transparent; text-transform: uppercase; letter-spacing: 2px; }
        .search-bar { display: flex; justify-content: flex-end; margin-bottom: 20px; }
        .search-bar input { width: 300px; padding: 10px 14px; border-radius: 20px; border: 1px solid #ccc; }
        .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
        .card { background: #fff; border-radius: 12px; padding: 15px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .card img { width: 100%; height: 180px; object-fit: cover; border-radius: 10px; margin-bottom: 10px; }
        .title { font-size: 18px; font-weight: bold; margin-bottom: 5px; }
        .price { color: #d9534f; font-weight: bold; margin-bottom: 8px; }
        .location { color: #555; margin-bottom: 10px; }
        .btns { display: flex; justify-content: space-between; margin-top: 10px; align-items: center; }
        .btn { padding: 8px 14px; border: none; border-radius: 6px; cursor: pointer; }
        .btn.details { background: #007bff; color: #fff; }
        .wishlist-btn { font-size: 20px; cursor: pointer; background: none; border: none; }
        .wishlist-btn.hearted { color: red; }
      `}</style>

      <h1 className="heading">Browse Properties</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by price, type, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="cards">
        {filtered.map((p) => {
          const imageUrl = p.image || p.imageUrl || (p.images && p.images[0]);
          return (
            <div key={p.id} className="card">
              {imageUrl ? <img src={imageUrl} alt={p.title} /> : <div>No Image</div>}
              <div className="title">{p.title}</div>
              <div className="price">Rs.{p.monthlyRent}/Month</div>
              <div className="location">📍 {p.location}</div>
              <div className="btns">
                <button
                  className="btn details"
                  onClick={() => navigate(`/property/${p.id}`)}
                >
                  View Details
                </button>
                <button
                  className={`wishlist-btn ${wishlist[p.id] ? "hearted" : ""}`}
                  onClick={() => toggleWishlist(p)}
                >
                  {wishlist[p.id] ? "❤️" : "🤍"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}