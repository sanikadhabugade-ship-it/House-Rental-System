// import React, { useState } from "react";
// import { ref, push } from "firebase/database";
// import database from "../firebase";

// const Properties = () => {
//   const [formData, setFormData] = useState({
//     title: "",
//     location: "",
//     type: "",
//     price: "",
//     image: "",
//   });

//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const propertyRef = ref(database, "properties");
//       await push(propertyRef, formData);
//       setMessage("Property added successfully!");
//       setFormData({
//         title: "",
//         location: "",
//         type: "",
//         price: "",
//         image: "",
//       });
//     } catch (err) {
//       console.error("Error adding property:", err);
//       setMessage("Failed to add property.");
//     }
//   };

//   const styles = {
//     form: {
//       maxWidth: "500px",
//       margin: "40px auto",
//       padding: "30px",
//       borderRadius: "10px",
//       backgroundColor: "#f4f4f4",
//       boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//       fontFamily: "Arial, sans-serif",
//     },
//     title: {
//       fontSize: "24px",
//       fontWeight: "bold",
//       marginBottom: "20px",
//       textAlign: "center",
//     },
//     input: {
//       width: "100%",
//       padding: "10px",
//       marginBottom: "15px",
//       borderRadius: "6px",
//       border: "1px solid #ccc",
//     },
//     button: {
//       padding: "10px 20px",
//       backgroundColor: "#007BFF",
//       color: "#fff",
//       border: "none",
//       borderRadius: "6px",
//       cursor: "pointer",
//       width: "100%",
//       fontSize: "16px",
//     },
//     message: {
//       marginTop: "15px",
//       textAlign: "center",
//       color: "green",
//     },
//   };

//   return (
//     <form style={styles.form} onSubmit={handleSubmit}>
//       <div style={styles.title}>Add New Property</div>

//       <input
//         type="text"
//         name="title"
//         placeholder="Property Title"
//         style={styles.input}
//         value={formData.title}
//         onChange={handleChange}
//         required
//       />

//       <input
//         type="text"
//         name="location"
//         placeholder="Location"
//         style={styles.input}
//         value={formData.location}
//         onChange={handleChange}
//         required
//       />

//       <select
//         name="type"
//         style={styles.input}
//         value={formData.type}
//         onChange={handleChange}
//         required
//       >
//         <option value="">Select Type</option>
//         <option value="Residential">Residential</option>
//         <option value="Commercial">Commercial</option>
//       </select>

//       <input
//         type="text"
//         name="price"
//         placeholder="Price (e.g., ₹50,000/month or ₹1.5 Cr)"
//         style={styles.input}
//         value={formData.price}
//         onChange={handleChange}
//         required
//       />

//       <input
//         type="text"
//         name="image"
//         placeholder="Image URL"
//         style={styles.input}
//         value={formData.image}
//         onChange={handleChange}
//         required
//       />

//       <button type="submit" style={styles.button}>Add Property</button>

//       {message && <div style={styles.message}>{message}</div>}
//     </form>
//   );
// };

// export default Properties;
