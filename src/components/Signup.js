// src/pages/Signup.js

import React, { useState } from "react";
import { auth, database } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { ref, set } from "firebase/database";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    contact: "",
    role: "tenant"
  });

  const [error, setError] = useState("");

  // ✅ Authorized admin emails list
  const authorizedAdminEmails = [
    "admin@example.com",
    "manager@yourcompany.com"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { fullName, email, password, confirmPassword, address, contact, role } = formData;

    // ❌ Check for password mismatch
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // ✅ Restrict admin registration to authorized emails only
    if (role === "admin" && !authorizedAdminEmails.includes(email.toLowerCase())) {
      setError("You are not authorized to register as an admin.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ✅ Save user info in Realtime Database
      await set(ref(database, "users/" + user.uid), {
        fullName,
        email,
        address,
        contact,
        role
      });

      alert("Registration successful!");

      // ✅ Role-based redirection
      if (role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.heading}>🏠 House Rental Registration</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label>Full Name:</label>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <label>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <label>Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <label>Address:</label>
          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            style={{ ...styles.input, height: "80px", resize: "none" }}
            required
          ></textarea>

          <label>Phone No:</label>
          <input
            type="tel"
            name="contact"
            placeholder="Contact Number"
            value={formData.contact}
            onChange={handleChange}
            style={styles.input}
            required
          />

          {/* <label>Role:</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="tenant">Tenant</option>
            <option value="owner">Owner</option>
            <option value="agent">Agent</option> 
           <option value="admin">Admin</option> 
          </select>  */}

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Register
          </button>
        </form>

        <p style={styles.linkText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(to right, #f0f4f8, #d9e2ec)"
  },
  container: {
    width: "100%",
    maxWidth: "500px",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    background: "#fff",
    margin: "20px"
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#1e3a8a",
    fontWeight: "bold"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px 15px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    outline: "none"
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    background: "#1e40af",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  error: {
    color: "red",
    textAlign: "center"
  },
  linkText: {
    marginTop: "15px",
    textAlign: "center"
  },
  link: {
    color: "#1d4ed8",
    fontWeight: "bold",
    textDecoration: "none"
  }
};
