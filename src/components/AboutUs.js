import React from "react";

export default function AboutUs() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
        gap: "40px",
        padding: "60px 10%",
        background: "#fff",
      }}
    >
      {/* Left Side - Text */}
      <div>
        <h2 style={{ fontSize: "2.5rem", fontWeight: "600", marginBottom: "20px", color: "#222" }}>
          A lifestyle tailor-made for you
        </h2>
        <p style={{ fontSize: "1.1rem", color: "#555", lineHeight: "1.6" }}>
          With diverse housing options, you're not just choosing a home; you're
          crafting a lifestyle that reflects your individuality. Beyond mere
          renting, we're here to support your everyday living, hassle-free.
        </p>
      </div>

      {/* Right Side - Image */}
      <div style={{ textAlign: "center" }}>
        <img
          src="https://images.unsplash.com/photo-1622308644420-028ad52d69f3?auto=format&fit=crop&w=1200&q=80"
          alt="Happy family at home"
          style={{
            width: "100%",
            borderRadius: "15px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        />
      </div>
    </section>
  );
}