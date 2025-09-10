import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../firebase";

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });

  const loadUsers = async () => {
    const data = await fetchUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filtered = users.filter(user =>
    (user.fullName || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 2500);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      await deleteUser(id);
      showToast(`User ${name} deleted`, "error");
      loadUsers();
    }
  };

  return (
    <div className="user-management-container">
      <h2>User Management</h2>
      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {filtered.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>No users found.</p>
      ) : (
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id}>
                <td>{u.fullName}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button className="view-btn" onClick={() => setSelectedUser(u)}>View</button>
                  <button className="delete-btn" onClick={() => handleDelete(u.id, u.fullName)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* User Details Modal */}
      {selectedUser && (
        <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="user-details-card" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedUser.fullName}</h3>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Role:</b> {selectedUser.role}</p>
            <p><b>Status:</b> {selectedUser.status}</p>
            <p><b>Phone:</b> {selectedUser.phone || "N/A"}</p>
            <p><b>Joined:</b> {selectedUser.joinedDate || "N/A"}</p>
            <button className="close-btn" onClick={() => setSelectedUser(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.message && (
        <div className={`custom-toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      <style>{`
        .user-management-container {
          max-width: 1100px;
          margin: 30px auto;
          padding: 20px;
          background: #f9f9f9;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.1);
          position: relative;
        }
        h2 { text-align: center; color: #007bff; margin-bottom: 20px; }
        .search-input {
          padding: 8px 12px;
          width: 300px;
          margin-bottom: 15px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
        }
        .users-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        .users-table th, .users-table td {
          padding: 10px 12px;
          border: 1px solid #ddd;
          text-align: center;
        }
        .users-table th { background: #007bff; color: #fff; }
        .users-table button {
          margin: 2px;
          padding: 6px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
        }
        .view-btn { background: #17a2b8; color: #fff; }
        .view-btn:hover { background: #138496; }
        .delete-btn { background: #dc3545; color: #fff; }
        .delete-btn:hover { background: #c82333; }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex; justify-content: center; align-items: center;
          z-index: 1000;
        }
        .user-details-card {
          background: #fff;
          padding: 25px 30px;
          border-radius: 12px;
          max-width: 450px;
          width: 90%;
          box-shadow: 0 6px 20px rgba(0,0,0,0.2);
          text-align: left;
          position: relative;
        }
        .user-details-card h3 {
          margin-top: 0;
          color: #007bff;
          text-align: center;
        }
        .user-details-card p {
          margin: 8px 0;
          font-size: 14px;
        }
        .close-btn {
          margin-top: 15px;
          width: 100%;
          padding: 10px;
          background: #dc3545;
          color: #fff;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
        }
        .close-btn:hover { background: #c82333; }

        /* Toast */
        .custom-toast {
          position: fixed;
          top: 20px;
          right: 20px;
          padding: 12px 18px;
          border-radius: 8px;
          color: #fff;
          font-weight: bold;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          z-index: 999;
          animation: fadeInOut 2.5s forwards;
        }
        .custom-toast.success { background: #28a745; }
        .custom-toast.error { background: #dc3545; }
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(-20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-20px); }
        }

        @media(max-width: 900px){
          .users-table th, .users-table td { font-size: 14px; padding: 6px 8px; }
          .users-table button { padding: 4px 6px; font-size: 12px; }
          .search-input { width: 100%; }
        }
      `}</style>
    </div>
  );
}