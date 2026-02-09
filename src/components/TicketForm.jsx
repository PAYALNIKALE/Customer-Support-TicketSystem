import { useState } from "react";
import axios from "axios";

const TicketForm = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    category: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/tickets",
        formData
      );

      alert("Ticket raised successfully ✅");

      setFormData({
        customerName: "",
        email: "",
        category: "",
        description: ""
      });
    } catch (err) {
      console.error(err);
      alert("Failed to raise ticket ❌");
    }
  };

  return (
    <div className="container">
      <div className="card">   {/* 👈 WHITE CARD */}
        <form onSubmit={handleSubmit}>
          <h2>Collect Ticket</h2>

          <label>Customer Name</label>
          <input
            type="text"
            name="customerName"
            required
            value={formData.customerName}
            onChange={handleChange}
          />

          <label>E-mail</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label>Issue Category</label>
          <select
            name="category"
            required
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            <option value="Payment">Payment</option>
            <option value="Technical">Technical</option>
            <option value="General">General</option>
          </select>

          <label>Issue Description</label>
          <input
            type="text"
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
          />

          <button className="btn primary" type="submit">
            Collect Ticket
          </button>
        </form>
      </div>
    </div>
  );
};

export default TicketForm;
