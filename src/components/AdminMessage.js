import React, { useEffect, useState } from "react";
import { ref, onValue, update } from "firebase/database";
import { database } from "../firebase";

export default function AdminMessage() {
  const [messages, setMessages] = useState([]);
  const [replyText, setReplyText] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filter, setFilter] = useState("All"); // "All", "Pending", "Replied"

  // Fetch all messages
  useEffect(() => {
    const messagesRef = ref(database, "messages");
    onValue(messagesRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const arr = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setMessages(arr.reverse()); // show latest first
      } else {
        setMessages([]);
      }
    });
  }, []);

  // Send reply
  const sendReply = (msgId) => {
    if (!replyText.trim()) return;

    const replyData = {
      reply: replyText,
      status: "Replied",
      replyTime: new Date().toLocaleString(),
      replyBy: "Admin",
    };

    update(ref(database, `messages/${msgId}`), replyData)
      .then(() => {
        setReplyText("");
        setSelectedMessage(null);
        alert("✅ Reply sent successfully!");
      })
      .catch((err) => {
        console.error("Error saving reply:", err);
      });
  };

  // Filter messages
  const filteredMessages = messages.filter((msg) => {
    if (filter === "All") return true;
    return filter === "Pending" ? msg.status !== "Replied" : msg.status === "Replied";
  });

  return (
    <div className="messages-container">
      <h2>💬 Messages & Enquiries</h2>
      <p>Manage user enquiries and send quick replies.</p>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        {["All", "Pending", "Replied"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filteredMessages.length === 0 ? (
        <div className="empty-box">📭 No messages found.</div>
      ) : (
        <div className="messages-list">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`message-card ${
                msg.status === "Replied" ? "replied" : "pending"
              }`}
              onClick={() => setSelectedMessage(msg)}
            >
              <h4>📨 {msg.subject || "General Enquiry"}</h4>
              <p>
                <b>From:</b> {msg.name} ({msg.email})
              </p>
              <p className="preview">
                {msg.message ? msg.message.slice(0, 60) : "No content"}...
              </p>
              <span className="status">
                {msg.status === "Replied" ? "✅ Replied" : "⏳ Pending"}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Reply box */}
      {selectedMessage && (
        <div className="reply-box">
          <h3>Reply to {selectedMessage.name}</h3>
          <p>
            <b>Message:</b> {selectedMessage.message}
          </p>

          <div className="replies">
            {selectedMessage.reply ? (
              <div className="reply-item">
                <b>{selectedMessage.replyBy || "Admin"}:</b>{" "}
                {selectedMessage.reply}
                <span className="time">{selectedMessage.replyTime}</span>
              </div>
            ) : (
              <p className="no-replies">No replies yet.</p>
            )}
          </div>

          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Type your reply..."
          ></textarea>
          <div className="reply-actions">
            <button onClick={() => sendReply(selectedMessage.id)}>
              🚀 Send Reply
            </button>
            <button className="cancel" onClick={() => setSelectedMessage(null)}>
              ❌ Cancel
            </button>
          </div>
        </div>
      )}

      {/* CSS Styling */}
      <style>{`
        .messages-container {
          background: linear-gradient(135deg, #f0f4ff, #e8faff);
          padding: 20px;
          border-radius: 12px;
        }
        .filter-buttons {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }
        .filter-buttons button {
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          background: #ddd;
          transition: 0.3s;
        }
        .filter-buttons button.active {
          background: #2196f3;
          color: white;
        }
        .messages-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 10px;
        }
        .message-card {
          background: white;
          padding: 18px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: 0.3s;
          border-left: 6px solid #2196f3;
        }
        .message-card.pending { border-left-color: #ff9800; }
        .message-card.replied { border-left-color: #4caf50; }
        .message-card:hover { transform: translateY(-5px); }
        .message-card h4 { margin: 0 0 10px; color: #1976d2; }
        .message-card .preview { font-size: 14px; color: #555; margin: 8px 0; }
        .message-card .status { font-size: 13px; font-weight: bold; }
        .message-card.pending .status { color: #ff9800; }
        .message-card.replied .status { color: #4caf50; }
        .empty-box {
          text-align: center;
          padding: 40px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .reply-box {
          margin-top: 25px;
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          border-top: 6px solid #2196f3;
        }
        .reply-box textarea {
          width: 100%;
          height: 100px;
          margin-top: 12px;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          resize: none;
        }
        .reply-actions { margin-top: 12px; display: flex; gap: 12px; }
        .reply-actions button { padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer; font-size: 14px; transition: 0.3s; }
        .reply-actions button:first-child { background: #2196f3; color: white; }
        .reply-actions button.cancel { background: #ccc; color: black; }
        .replies {
          margin: 15px 0;
          padding: 10px;
          background: #f9f9f9;
          border-radius: 8px;
          max-height: 200px;
          overflow-y: auto;
        }
        .reply-item { margin-bottom: 8px; font-size: 14px; }
        .reply-item .time { display: block; font-size: 12px; color: gray; }
        .no-replies { font-size: 14px; color: #777; }
      `}</style>
    </div>
  );
}