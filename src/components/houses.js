import React from "react";

const houses = [
  {
    id: 1,
    title: "New Apartment Nice View",
    price: "$34,900/Month",
    description:
      "Beautiful Huge 1 Family House In Heart Of Westbury Newly Renovated With New Wood",
    bedrooms: 3,
    bathrooms: 2,
    size: "3450 Sq Ft",
    location: "Belmont Gardens, Chicago",
    status: "For Rent",
    statusColor: "green",
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
  },
  {
    id: 2,
    title: "Modern Apartments",
    price: "$34,900/Month",
    description:
      "Beautiful Huge 1 Family House In Heart Of Westbury Newly Renovated With New Wood",
    bedrooms: 3,
    bathrooms: 2,
    size: "3450 Sq Ft",
    location: "Belmont Gardens, Chicago",
    status: "For Sale",
    statusColor: "red",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
];

export default function Houses() {
  return (
    <div>
      <style>{`
        .container {
          padding: 20px;
          background: #f9fafb;
          min-height: 90vh;
          width:200px;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        .card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: 0.3s;
        }
        .card:hover {
          box-shadow: 0 6px 15px rgba(0,0,0,0.2);
        }
        .image-container {
          position: relative;
          height:100px;
          width:300px;
        }
        .card img {
          width: 70%;
          height: 220px;
          object-fit: cover;
        }
        .status {
          position: absolute;
          top: 10px;
          right: 10px;
          color: #fff;
          font-size: 14px;
          font-weight: bold;
          padding: 5px 12px;
          border-radius: 8px;
          
        }
        .status.green {
          background: green;
        }
        .status.red {
          background: red;
        }
        .overlay {
          position: absolute;
          bottom: 10px;
          left: 10px;
          color: white;
          font-size: 14px;
          display: flex;
          gap: 15px;
        }
        .content {
          padding: 15px;
        }
        .price {
          color: #e63946;
          font-weight: bold;
          font-size: 18px;
        }
        .title {
          font-size: 18px;
          font-weight: 600;
          margin: 5px 0;
        }
        .desc {
          color: #6b7280;
          font-size: 14px;
        }
        .details {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin-top: 10px;
          color: #374151;
        }
      `}</style>

      <div className="container">
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
          Featured Houses
        </h2>
        <div className="grid">
          {houses.map((house) => (
            <div key={house.id} className="card">
              {/* Image */}
              <div className="image-container">
                <img src={house.img} alt={house.title} />
                <span className={`status ${house.statusColor}`}>
                  {house.status}
                </span>
                <div className="overlay">
                  <span>📍 {house.location}</span>
                  <span>👤 4</span>
                  <span>📦 2</span>
                </div>
              </div>

              {/* Content */}
              <div className="content">
                <p className="price">{house.price}</p>
                <h3 className="title">{house.title}</h3>
                <p className="desc">{house.description}</p>

                <div className="details">
                  <span>🛏 {house.bedrooms} Bedrooms</span>
                  <span>🚿 {house.bathrooms} Bathrooms</span>
                  <span>{house.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}