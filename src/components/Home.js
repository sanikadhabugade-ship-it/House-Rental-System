import React, { useState, useEffect } from "react";

export default function HomePage() {
  // Background slides with tagline hints
  const slides = [
    {
      url: "https://images.unsplash.com/photo-1598257006626-48b5c5a2b1a3?auto=format&fit=crop&w=1600&q=80",
      tagline: "Find homes that bring happiness to your family",
    },
    {
      url: "https://images.unsplash.com/photo-1597092351544-3afc6b1a1f9b?auto=format&fit=crop&w=1600&q=80",
      tagline: "Perfect rental homes for couples & professionals",
    },
    {
      url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
      tagline: "Co-living spaces for friends & flatmates",
    },
    {
      url: "https://images.unsplash.com/photo-1600585152913-d6c4f4d2f397?auto=format&fit=crop&w=1600&q=80",
      tagline: "Start fresh with a home you’ll love",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          height: "100vh",
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), 
                            url(${slides[currentIndex].url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          transition: "background-image 1s ease-in-out",
          padding: "20px",
        }}
      >
        <div style={{ color: "#fff", maxWidth: "800px" }}>
          <h1 style={{ fontSize: "3rem", fontWeight: "700", marginBottom: "15px" }}>
            Discover a place you'll love
          </h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "30px", color: "#f5c542" }}>
            {slides[currentIndex].tagline}
          </p>

          {/* Search Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              background: "#fff",
              borderRadius: "50px",
              padding: "10px 20px",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            <select
              style={{
                border: "none",
                outline: "none",
                padding: "10px",
                borderRadius: "25px",
                fontSize: "1rem",
                flex: 1,
              }}
            >
              <option>Bangalore</option>
              <option>Mumbai</option>
              <option>Pune</option>
              <option>Delhi</option>
            </select>
            <input
              type="text"
              placeholder="Search locality, landmark or tech park"
              style={{
                border: "none",
                outline: "none",
                padding: "10px",
                borderRadius: "25px",
                fontSize: "1rem",
                flex: 2,
              }}
            />
            <button
              style={{
                background: "#0078ff",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "25px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.background = "#005fcc")}
              onMouseOut={(e) => (e.target.style.background = "#0078ff")}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        style={{
          background: "#0d1b2a",
          color: "#fff",
          padding: "50px 20px",
          textAlign: "center",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "2rem", color: "#f5c542" }}>1,00,000+</h2>
          <p>Homes Rented / Sold</p>
        </div>
        <div>
          <h2 style={{ fontSize: "2rem", color: "#f5c542" }}>2,00,000+</h2>
          <p>Happy Customers</p>
        </div>
        <div>
          <h2 style={{ fontSize: "2rem", color: "#f5c542" }}>1,00,000+</h2>
          <p>Trusted Owners</p>
        </div>
      </section>
    </div>
  );
}