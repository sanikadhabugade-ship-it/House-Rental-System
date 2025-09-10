import React, { useState } from "react";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. 📩");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    
    <div style={styles.container}>
       <Navbar/> 
      <h2 style={styles.heading}>📞 Contact Us</h2>
      <p style={styles.subHeading}>
        We'd love to hear from you! Please fill out the form below and we’ll get back to you soon.
      </p>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          style={styles.textarea}
          required
        />
        <button type="submit" style={styles.button}>Send Message</button>
      </form>

      <div style={styles.contactInfo}>
        <h3>📍 Our Office</h3>
        <p>123 RentEase Street, Pune, India</p>
        <p>📧 support@rentease.com</p>
        <p>📱 +91 98765 43210</p>
      </div>
      <Footer/>
    </div>
  );
}

const styles = {
  container: {
    padding: "60px 20px",
    textAlign: "center",
    backgroundColor: "#f9fafb",
  },
  heading: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#0f172a",
  },
  subHeading: {
    fontSize: "16px",
    color: "#475569",
    marginBottom: "30px",
  },
  form: {
    maxWidth: "600px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    minHeight: "120px",
  },
  button: {
    padding: "12px",
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  contactInfo: {
    marginTop: "40px",
    fontSize: "16px",
    color: "#334155",
  },
};