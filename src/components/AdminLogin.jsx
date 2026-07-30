import React, { useState } from "react";
import axios from "axios";

const AdminLogin = () => {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/login",
        loginData
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);

      alert("Login successful!");

      // We'll replace this with React Router navigation later
      window.location.href = "/admin/dashboard";
    } catch (error) {
      alert("Invalid username or password.");
      console.error(error);
    }
  };

  return (
    <section className="pr">
      <div className="pr-container">

        <div className="pr-header">
          <h2>🔐 Admin Login</h2>
          <p>Rev. Isaiah Kinyanjui Ministries</p>
        </div>

        <form onSubmit={handleSubmit} className="pr-form">

          <div>
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={loginData.username}
              onChange={handleChange}
              placeholder="Enter username"
              required
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit">
            Login
          </button>

        </form>

      </div>
    </section>
  );
};

export default AdminLogin;