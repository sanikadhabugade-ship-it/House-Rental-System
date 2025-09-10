import React from "react";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/register");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Welcome to House Rental Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}