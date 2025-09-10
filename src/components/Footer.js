import React from "react";

export default function Footer() {
  return (
    <footer>
      <style>{`
        .footer {
          background: #111827;
          color: #f9fafb;
          padding: 20px 10%;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 40px;
          height:200px;
        }
        .footer h3 {
          margin-bottom: 16px;
          font-size: 20px;
          color: #60a5fa;
        }
        .footer p, .footer li {
          font-size: 16px;
          line-height: 1.6;
          color: #d1d5db;
        }
        .footer ul {
          list-style: none;
          padding: 0;
        }
        .footer li {
          margin-bottom: 10px;
          cursor: pointer;
          transition: color 0.3s;
        }
        .footer li:hover {
          color: #fff;
        }
        .social-icons {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }
        .social-icons a {
          background: #1f2937;
          padding: 10px;
          border-radius: 50%;
          color: #60a5fa;
          text-decoration: none;
          font-size: 18px;
          transition: 0.3s;
        }
        .social-icons a:hover {
          background: #2563eb;
          color: white;
        }
        .bottom-bar {
          text-align: center;
          padding: 20px;
          background: #0f172a;
          color: #9ca3af;
          font-size: 14px;
          margin-top: -20px;
        }
      `}</style>

      <div className="footer">
        {/* Company Info */}
        <div>
          <h3>RentEase</h3>
          <p>
            The most trusted platform to find your dream home.  
            We connect property owners and tenants with ease, security,  
            and transparency.
          </p>
          <div className="social-icons">
            <a href="#">🌐</a>
            <a href="#">📘</a>
            <a href="#">🐦</a>
            <a href="#">📸</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li>🏠 Home</li>
            <li>ℹ️ About Us</li>
            <li>🛠 Services</li>
            <li>🏘 Properties</li>
            <li>📞 Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3>Our Services</h3>
          <ul>
            <li>Property Listings</li>
            <li>Owner & Tenant Support</li>
            <li>Easy Booking Management</li>
            <li>Secure Payments</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3>Contact Us</h3>
          <p>📍 123 Main Street, Pune, India</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 support@houserental.com</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bottom-bar">
        © {new Date().getFullYear()} HouseRental. All Rights Reserved.
      </div>
    </footer>
  );
}