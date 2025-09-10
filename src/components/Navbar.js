import React from "react";

export default function LandingNavbar() {
  return (
 <header style={styles.navbar}>
        <div style={styles.logo}>
          <span role="img" aria-label="house">🏠</span> RentEase
        </div>
        <nav style={styles.nav}>
          <a href="#home" style={styles.link}>Home</a>
          <a href="#about" style={styles.link}>About Us</a>
          <a href="#listings" style={styles.link}>Properties</a>
          <a href="#services" style={styles.link}>Services</a>
          
          <a href="#footer" style={styles.link}>Contact Us</a>
        </nav>
        <button style={styles.signupBtn}>Sign Up</button>
        <button style={styles.loginBtn}>Log In</button>
      </header>
  );
}

const styles = {
  // container: {
  //   fontFamily: "Arial, sans-serif",
  //   backgroundColor: "#fff",
  //   margin: 0,
  //   padding: 0,
  // },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 50px",
    position: "sticky",
    top: 0,
    backgroundColor: "#0f172a",
    zIndex: 1000,
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    color:"white",
  },
  nav: {
    display: "flex",
    gap: "20px",
  },
  link: {
    textDecoration: "none",
    fontSize: "16px",
    color: "white",
    fontWeight: "700",
  },
  loginBtn: {
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 20px",
    borderRadius: "20px",
    
    cursor: "pointer",
  },
};