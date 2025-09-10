// src/pages/Login.js

import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, database } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { ref, get } from "firebase/database";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // ✅ Save user info in localStorage for booking form
      localStorage.setItem("user", JSON.stringify({ email: user.email, uid: user.uid }));

      const roleRef = ref(database, `users/${user.uid}/role`);
      const snapshot = await get(roleRef);
      const role = snapshot.val();

      // ✅ Check if booking started
      const selectedProperty = localStorage.getItem("selectedProperty");

      if (role === "admin") {
        navigate("/Admindashboard");
      } else {
        if (selectedProperty) {
          navigate("/BookingForm"); // go to booking form
        } else {
          navigate("/UserDashboard"); // normal user flow
        }
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-heading">🔐 Login to Your Account</h2>
        <form onSubmit={handleLogin} className="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="login-error">{error}</p>}
          <button type="submit">Login</button>
        </form>
        <p className="signup-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>

      {/* Embedded CSS */}
      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-container {
          width: 100%;
          max-width: 400px;
          background: #ffffff;
          padding: 35px 30px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          text-align: center;
        }

        .login-heading {
          color: #004aad;
          margin-bottom: 25px;
          font-size: 24px;
          font-weight: 700;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .login-form input {
          padding: 12px 15px;
          font-size: 16px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background-color: #f5f7fa;
          transition: all 0.2s ease;
        }

        .login-form input:focus {
          outline: none;
          border-color: #00c6a7;
          box-shadow: 0 0 0 2px rgba(0, 198, 167, 0.2);
        }

        .login-form button {
          padding: 12px;
          font-size: 16px;
          background: linear-gradient(to right, #004aad, #00c6a7);
          color: #ffffff;
          border: none;
          border-radius: 25px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .login-form button:hover {
          background: linear-gradient(to right, #003080, #00a28a);
        }

        .login-error {
          color: red;
          font-size: 14px;
          margin-top: -10px;
          margin-bottom: -5px;
        }

        .signup-link {
          margin-top: 20px;
          font-size: 14px;
          color: #555;
        }

        .signup-link a {
          color: #004aad;
          font-weight: bold;
          text-decoration: none;
        }

        .signup-link a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}