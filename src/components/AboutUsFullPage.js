import React from "react";
import Navbar from "./Navbar";   // make sure you already have this component
import Footer from "./Footer";   // make sure you already have this component

export default function AboutUsFullPage() {
  return (
    <>
      <Navbar />
      <section style={{ padding: "80px 20px", backgroundColor: "#f9fafb" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", lineHeight: "1.7" }}>
          <h2 style={{ fontSize: "36px", fontWeight: "700", color: "#1f2937", textAlign: "center", marginBottom: "20px" }}>
            About RentEase
          </h2>
          <p style={{ fontSize: "18px", color: "#374151", marginBottom: "20px", textAlign: "center" }}>
            At RentEase, we’re not just about properties—we’re about people, trust, and making your rental journey smooth.
          </p>

          <h3 style={{ fontSize: "24px", fontWeight: "600", color: "#2563eb", marginTop: "30px" }}>Our Mission</h3>
          <p>
            To make renting homes easy, secure, and convenient by providing a reliable platform where tenants can
            explore verified listings and owners can showcase their properties with confidence.
          </p>

          <h3 style={{ fontSize: "24px", fontWeight: "600", color: "#2563eb", marginTop: "30px" }}>Why Choose Us?</h3>
          <ul style={{ marginLeft: "20px", marginTop: "10px" }}>
            <li>✅ Verified Property Listings</li>
            <li>✅ Transparent and Fair Process</li>
            <li>✅ Secure Communication & Payments</li>
            <li>✅ 24/7 Customer Support</li>
          </ul>

          <h3 style={{ fontSize: "24px", fontWeight: "600", color: "#2563eb", marginTop: "30px" }}>Our Vision</h3>
          <p>
            To redefine the rental experience by building a trusted ecosystem where finding a home feels effortless,
            exciting, and completely reliable.
          </p>
        </div>
      </section>
      <Footer />
    </>
  );
}