import React, { useState } from "react";
import axios from "axios";

const Prayerrequest = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    request: "",
    privateRequest: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await axios.post(
    `${process.env.REACT_APP_API_URL}/api/prayer-requests`,
    formData
);

   

    alert("🙏 Thank you. Your prayer request has been submitted successfully.");

    setFormData({
      name: "",
      email: "",
      category: "",
      request: "",
      privateRequest: false,
    });

  } catch (error) {

    console.error(error);

    alert("Something went wrong. Please try again.");

  }
};


  return (
  <section className="pr">
    <div className="pr-container">

      <div className="pr-header">
        <h5 className="station-name">
          📻 Rev. Isaiah Kinyanjui Radio
        </h5>

        <h2>🙏 Prayer Request</h2>

        <p>
          We believe in the power of prayer. Share your request with us and
          our prayer team will stand with you in faith.
        </p>

        <span>
          "Do not be anxious about anything, but in every situation,
          by prayer and petition, with thanksgiving,
          present your requests to God."
        </span>

        <small>Philippians 4:6</small>
      </div>

      <form onSubmit={handleSubmit} className="pr-form">

        <div>
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            placeholder="John Doe"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Email Address (Optional)</label>

          <input
            type="email"
            name="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Prayer Category</label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Choose a category</option>
            <option>Healing</option>
            <option>Family</option>
            <option>Marriage</option>
            <option>Finances</option>
            <option>Thanksgiving</option>
            <option>Salvation</option>
            <option>Work / School</option>
            <option>Spiritual Growth</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label>Your Prayer Request</label>

          <textarea
            rows="7"
            name="request"
            placeholder="Tell us how we can pray for you..."
            value={formData.request}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="private-check">
          <input
            type="checkbox"
            name="privateRequest"
            checked={formData.privateRequest}
            onChange={handleChange}
          />

          <span>Keep my prayer request private.</span>
        </div>

        <button type="submit">
          🙏 Submit Prayer Request
        </button>

        <p className="pr-note">
          🔒 Every prayer request is treated with love, respect and confidentiality.
        </p>

      </form>

    </div>
  </section>
);


};

export default Prayerrequest;