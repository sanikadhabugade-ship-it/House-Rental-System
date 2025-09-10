// src/User/MessagesEnquiry.js
import React, { useState, useEffect } from "react";
import { getAuth } from "firebase/auth";
import { database } from "../firebase";
import { ref, onValue, push } from "firebase/database";

export default function MessagesEnquiry() {
  const auth = getAuth();
  const currentUser = auth.currentUser;

  const [formData, setFormData] = useState({
    name: "",
    email: currentUser?.email || "",
    subject: "",
    message: "",
  });

  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState("new");
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // ✅ Show toast
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  // ✅ Fetch fullname
  useEffect(() => {
    if (currentUser) {
      const userRef = ref(database, "users/" + currentUser.uid);
      onValue(userRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          setFormData((prev) => ({
            ...prev,
            name: data.fullName || "",
            email: currentUser.email,
          }));
        }
      });
    }
  }, [currentUser]);

  // ✅ Fetch messages
  useEffect(() => {
    if (currentUser) {
      const msgRef = ref(database, "messages");
      onValue(msgRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          const userMsgs = Object.values(data).filter(
            (msg) => msg.userId === currentUser.uid
          );
          setMessages(userMsgs);
        }
      });
    }
  }, [currentUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.subject || !formData.message) {
      showToast("Please fill subject and message.", "error");
      return;
    }

    push(ref(database, "messages"), {
      userId: currentUser.uid,
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      timestamp: Date.now(),
      reply: "",
    });

    showToast("Message sent successfully ✅", "success");

    setFormData({ ...formData, subject: "", message: "" });
    setActiveTab("chats");
  };

  return (
    <div className="enquiry-container">
      {/* Tabs */}
      <div className="tab-buttons">
        <button
          className={activeTab === "new" ? "active" : ""}
          onClick={() => setActiveTab("new")}
        >
          ✍️ New Enquiry
        </button>
        <button
          className={activeTab === "chats" ? "active" : ""}
          onClick={() => setActiveTab("chats")}
        >
          💬 My Chats
        </button>
        <button
          className={activeTab === "pending" ? "active" : ""}
          onClick={() => setActiveTab("pending")}
        >
          ⏳ Pending Replies
        </button>
      </div>

      {/* New Enquiry Form */}
      {activeTab === "new" && (
        <div className="enquiry-form">
          <h2>📩 Send a Message / Enquiry</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" name="name" value={formData.name} readOnly />
            <input type="email" name="email" value={formData.email} readOnly />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      )}

      {/* My Chats */}
      {activeTab === "chats" && (
        <div className="messages-list">
          <h2>💬 My Chats</h2>
          {messages.length > 0 ? (
            messages.map((msg, i) => (
              <div key={i} className="chat-bubble user">
                <strong>Me:</strong> {msg.message}
                {msg.reply && (
                  <div className="chat-bubble admin">
                    <strong>Admin:</strong> {msg.reply}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p>No chats yet.</p>
          )}
        </div>
      )}

      {/* Pending Replies */}
      {activeTab === "pending" && (
        <div className="messages-list">
          <h2>⏳ Pending Replies</h2>
          {messages.filter((msg) => !msg.reply).length > 0 ? (
            messages
              .filter((msg) => !msg.reply)
              .map((msg, i) => (
                <div key={i} className="chat-bubble pending">
                  <strong>{msg.subject}:</strong> {msg.message}
                </div>
              ))
          ) : (
            <p>All messages have been replied ✅</p>
          )}
        </div>
      )}

      {/* Toast */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>{toast.message}</div>
      )}

      <style>{formCss}</style>
    </div>
  );
}

const formCss = `
  .enquiry-container {
    max-width: 1200px;
    margin: auto;
    padding: 25px;
    background: #f9fafb;
    border-radius: 16px;
    box-shadow: 0 8px 22px rgba(0,0,0,0.08);
  }

  /* Tabs */
  .tab-buttons {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    background: #fff;
    padding: 8px;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  }
  .tab-buttons button {
    flex: 1;
    padding: 12px;
    border: none;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    font-weight: 600;
    color: #374151;
    transition: all 0.3s;
  }
  .tab-buttons button.active:nth-child(1) {
    background: #7c3aed;
    color: #fff;
  }
  .tab-buttons button.active:nth-child(2) {
    background: #2563eb;
    color: #fff;
  }
  .tab-buttons button.active:nth-child(3) {
    background: #16a34a;
    color: #fff;
  }

  /* Form */
  .enquiry-form {
    background: white;
    padding: 25px;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.1);
  }
  .enquiry-form h2 { text-align: center; margin-bottom: 20px; }
  .enquiry-form input, .enquiry-form textarea {
    width: 90%;
    padding: 12px;
    margin-bottom: 12px;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 15px;
  }
  .enquiry-form textarea { min-height: 100px; }
  .enquiry-form button {
    width: 93%;
    padding: 12px;
    background: linear-gradient(90deg, #7c3aed, #6d28d9);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
  }

  /* Messages */
  .messages-list {
    background: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.1);
  }
  .chat-bubble {
    padding: 12px 16px;
    margin-bottom: 10px;
    border-radius: 12px;
    max-width: 80%;
    font-size: 14px;
  }
  .chat-bubble.user {
    background: #ede9fe;
    color: #5b21b6;
  }
  .chat-bubble.admin {
    background: #dbeafe;
    color: #16a34a;
    margin-top: 6px;
  }
  .chat-bubble.pending {
    background: #fef9c3;
    color: #92400e;
  }

  /* Toast */
  .toast {
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 14px 22px;
    border-radius: 8px;
    font-weight: 600;
    color: white;
    animation: fadeInOut 3s ease forwards;
    z-index: 9999;
  }
  .toast.success { background: #16a34a; }
  .toast.error { background: #dc2626; }
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translateY(20px); }
    10% { opacity: 1; transform: translateY(0); }
    90% { opacity: 1; }
    100% { opacity: 0; transform: translateY(20px); }
  }
`;