import React, { useEffect, useState } from "react";

export default function PopularListingPage() {
  // Animated counters
  const [counts, setCounts] = useState({
    apartments: 0,
    villas: 0,
    pg: 0,
    studios: 0,
  });

  useEffect(() => {
    const target = { apartments: 150, villas: 80, pg: 50, studios: 40 };
    const interval = setInterval(() => {
      setCounts((prev) => {
        let updated = { ...prev };
        let done = true;
        for (let key in target) {
          if (prev[key] < target[key]) {
            updated[key] = prev[key] + 1;
            done = false;
          }
        }
        if (done) clearInterval(interval);
        return updated;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🏡 Popular Listings</h2>
      <p style={styles.subtitle}>Explore our most rented property types</p>

      <div style={styles.cards}>
        {/* Apartments */}
        <div style={styles.card}>
          <h3 style={styles.number}>{counts.apartments}+</h3>
          <p style={styles.label}>Apartments</p>
        </div>

        {/* Villas */}
        <div style={styles.card}>
          <h3 style={styles.number}>{counts.villas}+</h3>
          <p style={styles.label}>Luxury Villas</p>
        </div>

        {/* PG Rooms */}
        <div style={styles.card}>
          <h3 style={styles.number}>{counts.pg}+</h3>
          <p style={styles.label}>PG Rooms</p>
        </div>

        {/* Studios */}
        <div style={styles.card}>
          <h3 style={styles.number}>{counts.studios}+</h3>
          <p style={styles.label}>Studios</p>
        </div>
      </div>
    </div>
  );
}

/* Internal CSS */
const styles = {
  container: {
    padding: "60px 20px",
    maxWidth: "1100px",
    margin: "0 auto",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "30px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "40px",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    transition: "transform 0.2s",
  },
  number: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#2563eb",
    margin: "0 0 10px",
  },
  label: {
    fontSize: "16px",
    color: "#333",
  },
};