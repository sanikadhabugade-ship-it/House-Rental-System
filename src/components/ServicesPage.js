import React from "react";

export default function ServicesPage() {
  const services = [
    {
      title: "Property Listing",
      desc: "Browse thousand of verified rental properties with ease.",
      btn: "Find A Home →",
      icon: "🏡",
    },
    {
      title: "Rent a home",
      desc: "Over 1 million+ homes for rent available, we can match you with a house you will want to call home.",
      btn: "Find A Home →",
      icon: "💰",
    },
    {
      title: "Easy Booking",
      desc: "Quick and transporant booking process for tentants.",
      btn: "Find A Home →",
      icon: "🤝",
    },
  ];

  return (
    <div className="services-section">
      <p className="small-heading">Our Services</p>
      <h2 className="main-heading">Our Main Focus</h2>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <a href="/properties" className="service-btn">
              {service.btn}
            </a>
          </div>
        ))}
      </div>

      {/* Internal CSS */}
      <style>{`
        .services-section {
          text-align: center;
          padding: 60px 10%;
          background: white;
        }

        .small-heading {
          font-size: 18px;
          color: #ff4c60;
          font-weight: 800;
          margin-bottom: 5px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .main-heading {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 40px;
          color: #222;
        }

        .services-container {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 25px;
        }

        .service-card {
          background: #e6f0ff;
          padding: 25px;
          width: 300px;
          border-radius: 12px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s, box-shadow 0 4px 12px rgba(0,0,0,0.1);
          text-align: center;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }

        .icon {
          font-size: 40px;
          margin-bottom: 15px;
        }

        .service-card h3 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #111;
        }

        .service-card p {
          font-size: 14px;
          color: black;
          margin-bottom: 20px;
          line-height: 1.5;
          font-weight:bold;
        }

        .service-btn {
          display: inline-block;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          color: #ff4c60;
          transition: color 0.3s;
        }

        .service-btn:hover {
          color: #e63950;
        }
      `}</style>
    </div>
  );
}