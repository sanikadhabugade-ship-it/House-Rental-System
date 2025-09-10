import React from "react";
import AboutUsPage from "./AboutUs";
import ServicesPage from "./ServicesPage";
import PopularListingPage from "./PopularListingPage";
import Footer from "./Footer";

export default function LandingPage() {
  return (
    <div>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: "Segoe UI", Arial, sans-serif;
          color: #1e293b;
          background-color: #f9fafb;
        }

        /* Navbar */
        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          padding: 15px 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(6px);
          z-index: 1000;
          height:70px;
        }
        .logo {
          font-size: 22px;
          font-weight: bold;
          color: #fff;
        }
        .navbar nav {
          display: flex;
          gap: 25px;
        }
        .navbar nav a {
          color: #e2e8f0;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s;
        }
        .navbar nav a:hover {
          color: #38bdf8;
        }
        .auth-buttons {
          display: flex;
          gap: 10px;
        }
        .auth-buttons button {
          border: none;
          padding: 8px 18px;
          border-radius: 20px;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .signup-btn {
          background: #3b82f6;
          color: #fff;
        }
        .signup-btn:hover {
          background: #2563eb;
        }
        .login-btn {
          background: #1e293b;
          color: #fff;
          border: 1px solid #3b82f6;
        }
        .login-btn:hover {
          background: #3b82f6;
          color: #fff;
        }

        /* Hero */
        .hero {
          height: 100vh;
          background: url("https://png.pngtree.com/thumb_back/fh260/background/20230705/pngtree-d-render-illustration-of-a-house-keychain-held-in-a-hand-image_3822389.jpg")
            center/cover no-repeat;
          display: flex;
          align-items: center;
          padding-left: 80px;
          position: relative;
        }
        .hero::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
        }
        .hero-content {
          position: relative;
          color: #fff;
          max-width: 600px;
          z-index: 1;
        }
        .hero-content h1 {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.2;
        }
        .hero-content p {
          margin-top: 15px;
          font-size: 18px;
          color: #e2e8f0;
        }
        .cta-btn {
          margin-top: 25px;
          background: #3b82f6;
          border: none;
          color: #fff;
          padding: 14px 30px;
          border-radius: 30px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .cta-btn:hover {
          background: #2563eb;
          transform: translateY(-3px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.25);
        }

        /* Sections */
        .section {
          padding: 80px 60px;
          text-align: center;
        }
        .section-title {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 40px;
          color: #0f172a;
        }
        .bg-light {
          background: #f1f5f9;
        }

        /* Footer */
        .footer {
          background: #0f172a;
          color: #e2e8f0;
          text-align: center;
          padding: 40px 20px;
        }
      `}</style>

      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <span role="img" aria-label="house">🏠</span> RentEase
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#listings">Listings</a>
          <a href="#services">Services</a>
          <a href="#footer">Contact</a>
        </nav>
        <div className="auth-buttons">
          <button className="signup-btn">Sign Up</button>
          <button className="login-btn">Log In</button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Find Your Next Perfect Place To Live</h1>
          <p>Discover verified rental properties at your fingertips.</p>
          <button className="cta-btn">Browse Properties</button>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="section">
        {/* <h2 className="section-title">About Us</h2> */}
        <AboutUsPage />
      </section>

      {/* Popular Listings */}
      <section id="listings" className="section bg-light">
        {/* <h2 className="section-title">Popular Listings</h2> */}
        <PopularListingPage />
      </section>

      {/* Services */}
      <section id="services" className="section">
        {/* <h2 className="section-title">Our Services</h2> */}
        <ServicesPage />
      </section>

      {/* Footer */}
      <footer id="footer" className="footer">
        <Footer />
      </footer>
    </div>
  );
}