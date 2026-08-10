import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
  `${process.env.REACT_APP_API_URL}/api/admin/login`,
  loginData
);
    

      // Save admin details
      localStorage.setItem(
        "admin",
        JSON.stringify(response.data.admin)
      );

      // Save token if your backend sends one
      if (response.data.token) {
        localStorage.setItem(
          "adminToken",
          response.data.token
        );
      }

      alert("Admin login successful!");

      navigate("/admin/dashboard");

    } catch (error) {
      console.error("Admin login error:", error);

      setError(
        error.response?.data?.message ||
        "Invalid admin username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(48,34,0,0.82), rgba(24,18,5,0.92)), url('/images/bible.avif')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "500px",
          borderRadius: "20px",
          backgroundColor: "rgba(255,255,255,0.96)",
        }}
      >

        <div className="text-center mb-4">
          <h2
            style={{
              color: "#8B5A00",
              fontWeight: "bold",
            }}
          >
            🔐 Admin Login
          </h2>

          <p className="text-muted">
            Rev. Isaiah Kinyanjui Ministries
          </p>

          <small className="text-muted">
            Administrator access only
          </small>
        </div>

        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">
              Username
            </label>

            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Enter admin username"
              value={loginData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter admin password"
              value={loginData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            disabled={loading}
            style={{
              backgroundColor: "#C69214",
              color: "white",
              fontWeight: "bold",
              borderRadius: "30px",
              padding: "12px",
            }}
          >
            {loading
              ? "Signing in..."
              : "🔐 Login as Administrator"}
          </button>

        </form>
      </div>
    </section>
  );
};

export default AdminLogin;