import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const UserSignin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
  `${process.env.REACT_APP_API_URL}/api/auth/login`,
  formData
);

      // Save logged-in user
      localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);
navigate("/profile");
      // Save token if backend provides one
     if (response.data.token) {
  localStorage.setItem("token", response.data.token);
}

      alert("Login successful! ❤️");

      // Send normal user to their profile
      navigate("/profile");

    } catch (error) {
      console.error("User login error:", error);

      setError(
        error.response?.data?.message ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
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
            📖 Welcome Back
          </h2>

          <p className="text-muted">
            Sign in to continue your Bible journey.
          </p>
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
              placeholder="Enter username"
              value={formData.username}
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
              placeholder="Enter password"
              value={formData.password}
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
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>

        <div className="text-center mt-4">
          <p>
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                color: "#8B5A00",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Create one
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default UserSignin;