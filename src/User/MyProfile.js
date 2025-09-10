// src/user/MyProfile.js
import React, { useEffect, useState } from "react";
import { auth, database } from "../firebase";
import { ref, onValue, update } from "firebase/database";
import { reauthenticateWithCredential, EmailAuthProvider, updatePassword } from "firebase/auth";

export default function MyProfile() {
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({});
  const [mode, setMode] = useState("view"); // view | edit | password
  const [passwordData, setPasswordData] = useState({ newPassword: "", confirm: "" });
  const [toast, setToast] = useState({ msg: "", type: "" });

  // Fetch user data
  useEffect(() => {
    let unsubscribeData = null;
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        const userRef = ref(database, "users/" + user.uid);
        unsubscribeData = onValue(userRef, (snapshot) => {
          const data = snapshot.val() || {};
          setUserData(data);
          setFormData(data);
        });
      } else {
        setUserData(null);
        setFormData({});
      }
    });
    return () => {
      unsubscribeAuth();
      if (unsubscribeData) unsubscribeData();
    };
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const saveChanges = () => {
    const user = auth.currentUser;
    if (user) {
      const userRef = ref(database, "users/" + user.uid);
      update(userRef, formData);
      setUserData(formData);
      setMode("view");
      showToast("✅ Profile updated successfully!", "success");
    }
  };

  const handlePasswordChange = async () => {
    if (!passwordData.newPassword || passwordData.newPassword !== passwordData.confirm) {
      showToast("❌ Passwords do not match!", "error");
      return;
    }
    const user = auth.currentUser;
    if (user) {
      try {
        const currentPassword = prompt("Enter your current password to confirm:");
        if (!currentPassword) return;
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        await updatePassword(user, passwordData.newPassword);
        setPasswordData({ newPassword: "", confirm: "" });
        showToast("🔒 Password updated successfully!", "success");
        setMode("view");
      } catch (err) {
        showToast("❌ Error: " + err.message, "error");
      }
    }
  };

  const showToast = (msg, type) => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "" }), 3000);
  };

  if (!userData) return <p style={styles.loading}>Loading profile...</p>;

  return (
    <div style={styles.page}>
      {/* Toast */}
      {toast.msg && (
        <div style={{ ...styles.toast, backgroundColor: toast.type === "success" ? "#16a34a" : "#dc2626" }}>
          {toast.msg}
        </div>
      )}

      <div style={styles.card}>
        {/* Profile Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>{userData.fullName ? userData.fullName.charAt(0) : "U"}</div>
          <div>
            <h2 style={styles.name}>{userData.fullName || "User"}</h2>
            <p style={styles.email}>{userData.email}</p>
          </div>
        </div>

        {/* Profile Details */}
        {mode === "view" && (
          <div style={styles.details}>
            <h3 style={styles.sectionTitle}>Profile Details</h3>
            <p><b>Name:</b> {userData.fullName}</p>
            <p><b>Email:</b> {userData.email}</p>
            <p><b>Phone:</b> {userData.contact || "N/A"}</p>
            <p><b>Address:</b> {userData.address || "N/A"}</p>
            <div style={styles.actions}>
              <button style={styles.editBtn} onClick={() => setMode("edit")}>✏️ Edit Profile</button>
              <button style={styles.passwordBtn} onClick={() => setMode("password")}>🔒 Change Password</button>
            </div>
          </div>
        )}

        {/* Edit Profile Form */}
        {mode === "edit" && (
          <div style={styles.form}>
            <h3 style={styles.sectionTitle}>✏️ Edit Profile</h3>
            <input style={styles.input} name="fullName" value={formData.fullName || ""} onChange={handleChange} placeholder="Full Name" />
            <input style={styles.input} name="email" value={formData.email || ""} onChange={handleChange} placeholder="Email" />
            <input style={styles.input} name="contact" value={formData.contact || ""} onChange={handleChange} placeholder="Phone" />
            <input style={styles.input} name="address" value={formData.address || ""} onChange={handleChange} placeholder="Address" />
            <div style={styles.actions}>
              <button style={styles.saveBtn} onClick={saveChanges}>💾 Save</button>
              <button style={styles.cancelBtn} onClick={() => setMode("view")}>❌ Cancel</button>
            </div>
          </div>
        )}

        {/* Change Password Form */}
        {mode === "password" && (
          <div style={styles.form}>
            <h3 style={styles.sectionTitle}>🔒 Change Password</h3>
            <input style={styles.input} type="password" placeholder="New Password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} />
            <input style={styles.input} type="password" placeholder="Confirm Password" value={passwordData.confirm} onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })} />
            <div style={styles.actions}>
              <button style={styles.saveBtn} onClick={handlePasswordChange}>✅ Update</button>
              <button style={styles.cancelBtn} onClick={() => setMode("view")}>❌ Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Styles ---
const styles = {
  page: { padding: "30px", background: "#f5f7fa", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" },
  loading: { textAlign: "center", marginTop: "50px", fontSize: "18px" },
  card: { maxWidth: "600px", margin: "0 auto", background: "#fff", borderRadius: "15px", padding: "25px", boxShadow: "0 12px 25px rgba(0,0,0,0.15)" },
  header: { display: "flex", alignItems: "center", gap: "15px", marginBottom: "20px" },
  avatar: { width: "60px", height: "60px", borderRadius: "50%", background: "#2563eb", color: "#fff", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "22px", fontWeight: "bold" },
  name: { margin: "0", fontSize: "22px", color: "#1e3a8a" },
  email: { margin: "2px 0 0 0", color: "#6b7280" },
  details: { marginTop: "10px", lineHeight: "1.8" },
  sectionTitle: { marginBottom: "15px", color: "#1e3a8a" },
  form: { marginTop: "10px" },
  input: { display: "block", width: "100%", marginBottom: "15px", padding: "12px", borderRadius: "10px", border: "1px solid #ccc", fontSize: "14px" },
  actions: { display: "flex", gap: "10px", justifyContent: "center", marginTop: "15px" },
  editBtn: { background: "#2563eb", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "8px", cursor: "pointer" },
  passwordBtn: { background: "#16a34a", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "8px", cursor: "pointer" },
  saveBtn: { background: "#2563eb", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "8px", cursor: "pointer" },
  cancelBtn: { background: "#dc2626", color: "#fff", padding: "10px 20px", border: "none", borderRadius: "8px", cursor: "pointer" },
  toast: { position: "fixed", top: "20px", right: "20px", padding: "12px 20px", borderRadius: "10px", color: "#fff", fontWeight: "bold", zIndex: 1000, boxShadow: "0 5px 15px rgba(0,0,0,0.2)" },
};