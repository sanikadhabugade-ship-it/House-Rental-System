// src/user/WishlistPage.js
import React, { useEffect, useState } from "react";
import { ref, onValue, remove } from "firebase/database";
import { database } from "../firebase";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export default function WishlistPage() {
  const [properties, setProperties] = useState([]);
  const [toast, setToast] = useState({ msg: "", type: "" });
  const [userId, setUserId] = useState(null);

  // Track logged-in user
  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
        setProperties([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Fetch wishlist directly from DB for logged-in user
  useEffect(() => {
    if (!userId) return;

    const wishlistRef = ref(database, `wishlists/${userId}`);
    onValue(wishlistRef, (snapshot) => {
      const data = snapshot.val() || {};
      const propertyList = Object.keys(data).map((id) => ({
        id,
        ...data[id],
      }));
      setProperties(propertyList);
    });
  }, [userId]);

  // Show toast message
  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "" }), 2500);
  };

  // Remove property from wishlist
  const removeFromWishlist = (id) => {
    if (!userId) return;
    const itemRef = ref(database, `wishlists/${userId}/${id}`);
    remove(itemRef)
      .then(() => showToast("Removed from Wishlist ❤️", "success"))
      .catch(() => showToast("Failed to remove ❌", "error"));
  };

  return (
    <div className="wishlist-container">
      <style>{`
        .wishlist-container { min-height: 100vh; padding: 30px; background: #f0f8ff; }
        .heading { text-align: center; font-size: 36px; font-weight: 800; margin-bottom: 40px; background: linear-gradient(90deg, #ff416c, #ff4b2b); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-transform: uppercase; letter-spacing: 2px; }
        .wishlist-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 25px; padding: 10px; }
        .card { position: relative; background: #fff; border-radius: 18px; padding: 15px; box-shadow: 0 8px 24px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .card:hover { transform: translateY(-6px); }
        .card img { width: 100%; height: 200px; object-fit: cover; border-radius: 14px; margin-bottom: 15px; }
        .heart-btn { position: absolute; bottom: 18px; right: 18px; background: #fff; border: none; font-size: 22px; color: #ff4b2b; cursor: pointer; border-radius: 50%; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.25); }
        .title { font-size: 20px; font-weight: bold; margin-bottom: 8px; }
        .price { color: #d9534f; font-weight: bold; margin-bottom: 8px; }
        .location { color: #444; font-size: 14px; }
        .empty-msg { text-align: center; font-size: 18px; color: #777; margin-top: 60px; }
        .toast { position: fixed; bottom: 30px; right: 30px; color: #fff; padding: 14px 24px; border-radius: 10px; font-size: 15px; opacity: 0; transform: translateY(20px); transition: opacity 0.4s, transform 0.4s; z-index: 1000; }
        .toast.show { opacity: 1; transform: translateY(0); }
        .toast.success { background: linear-gradient(135deg, #28a745, #56d879); }
        .toast.error { background: linear-gradient(135deg, #dc3545, #ff6b81); }
      `}</style>

      <h1 className="heading">My Wishlist</h1>

      {!userId ? (
        <div className="empty-msg">🔒 Please login to see your wishlist</div>
      ) : properties.length === 0 ? (
        <div className="empty-msg">✨ No properties in your wishlist yet ❤️</div>
      ) : (
        <div className="wishlist-cards">
          {properties.map((p) => (
            <div key={p.id} className="card">
              {p.image ? (
                <img src={p.image} alt={p.title} />
              ) : (
                <div
                  style={{
                    height: "200px",
                    background: "#f0f0f0",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#aaa",
                  }}
                >
                  No Image
                </div>
              )}

              <div className="title">{p.title}</div>
              <div className="price">Rs.{p.monthlyRent}/Month</div>
              <div className="location">📍 {p.location}</div>

              <button
                className="heart-btn"
                onClick={() => removeFromWishlist(p.id)}
              >
                ❤️
              </button>
            </div>
          ))}
        </div>
      )}

      {toast.msg && (
        <div className={`toast show ${toast.type}`}>{toast.msg}</div>
      )}
    </div>
  );
}