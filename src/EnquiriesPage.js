import React from "react";

export default function EnquiriesPage() {
  const enquiries = [
    { id: 1, property: "2BHK Apartment in New York", date: "2025-08-20", status: "Pending" },
    { id: 2, property: "Luxury Villa in LA", date: "2025-08-21", status: "Replied" },
    { id: 3, property: "Modern Studio in Chicago", date: "2025-08-22", status: "Pending" },
  ];

  return (
    <div className="enquiry-container">
      <style>{`
        .enquiry-container {
          padding: 30px;
          background: #f9fafb;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        .enquiry-header {
          font-size: 22px;
          font-weight: bold;
          margin-bottom: 20px;
          color: #111827;
        }
        .enquiry-table {
          width: 100%;
          border-collapse: collapse;
        }
        .enquiry-table th, .enquiry-table td {
          padding: 14px 18px;
          text-align: left;
        }
        .enquiry-table th {
          background: #2563eb;
          color: white;
          font-size: 15px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .enquiry-table tr:nth-child(even) {
          background: #f3f4f6;
        }
        .badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
        }
        .badge.pending {
          background: #fef3c7;
          color: #92400e;
        }
        .badge.replied {
          background: #d1fae5;
          color: #065f46;
        }
      `}</style>

      {/* Header */}
      <div className="enquiry-header">📩 My Enquiries</div>

      {/* Table */}
      <table className="enquiry-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Property</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((enq) => (
            <tr key={enq.id}>
              <td>{enq.id}</td>
              <td>{enq.property}</td>
              <td>{enq.date}</td>
              <td>
                <span
                  className={`badge ${
                    enq.status.toLowerCase() === "pending" ? "pending" : "replied"
                  }`}
                >
                  {enq.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}