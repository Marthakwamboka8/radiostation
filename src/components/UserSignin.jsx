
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
  const [entering, setEntering] = useState("");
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

      const { role, user, admin } = response.data;

      // Clear previous login information
      localStorage.removeItem("user");
      localStorage.removeItem("admin");
      localStorage.removeItem("token");
      localStorage.removeItem("adminToken");

      // ADMINISTRATOR LOGIN
      if (role === "admin" && admin) {
        localStorage.setItem("admin", JSON.stringify(admin));

        if (response.data.token) {
          localStorage.setItem("adminToken", response.data.token);
        }

        setEntering(admin.username);

        setTimeout(() => {
          navigate("/admin/dashboard");
        }, 2800);
        return;
      }

      // ORDINARY USER LOGIN
      if (role === "user" && user) {
        localStorage.setItem("user", JSON.stringify(user));

        alert("Login successful!");

        navigate("/profile");
        return;
      }

      // Handle unexpected backend responses
      setError("Unable to identify your account. Please try again.");

    } catch (error) {
      console.error("Login error:", error);

      setError(
        error.response?.data?.message ||
        "Invalid username or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <style>{`
      @keyframes adminFade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes adminRise {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes adminRing {
        0% { transform: scale(0.5); opacity: 0.8; }
        100% { transform: scale(3); opacity: 0; }
      }
      @keyframes adminGlow {
        0%, 100% { box-shadow: 0 0 25px rgba(198,146,20,0.45); }
        50% { box-shadow: 0 0 55px rgba(198,146,20,0.9); }
      }
      @keyframes adminBar { from { width: 0; } to { width: 100%; } }

      .admin-entrance {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 20px;
        background: radial-gradient(circle at center, #3a2700 0%, #120d03 75%);
        animation: adminFade 0.6s ease forwards;
      }
      .admin-core {
        position: relative;
        width: 110px;
        height: 110px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 36px;
      }
      .admin-ring {
        position: absolute;
        inset: 0;
        border-radius: 50%;
        border: 2px solid #C69214;
        animation: adminRing 2.4s ease-out infinite;
      }
      .admin-emblem {
        width: 84px;
        height: 84px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 38px;
        color: #fff;
        background: linear-gradient(135deg, #C69214, #8B5A00);
        animation: adminGlow 1.8s ease-in-out infinite;
      }
      .admin-welcome {
        color: #fff;
        font-weight: bold;
        margin: 0 0 8px;
        opacity: 0;
        animation: adminRise 0.8s ease 0.5s forwards;
      }
      .admin-sub {
        color: #e6c36a;
        margin: 0 0 28px;
        opacity: 0;
        animation: adminRise 0.8s ease 0.9s forwards;
      }
      .admin-bar {
        width: 220px;
        height: 4px;
        border-radius: 10px;
        background: rgba(255,255,255,0.15);
        overflow: hidden;
      }
      .admin-bar span {
        display: block;
        height: 100%;
        background: #C69214;
        animation: adminBar 2.4s ease-in-out forwards;
      }
    `}</style>

    {entering && (
      <div className="admin-entrance">
        <div className="admin-core">
          <span className="admin-ring" />
          <span className="admin-ring" style={{ animationDelay: "0.8s" }} />
          <span className="admin-ring" style={{ animationDelay: "1.6s" }} />
          <div className="admin-emblem">✝</div>
        </div>

        <h2 className="admin-welcome">Welcome back, {entering}</h2>
        <p className="admin-sub">Opening your dashboard…</p>

        <div className="admin-bar">
          <span />
        </div>
      </div>
    )}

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
            Welcome Back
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
    </>
  );
};

export default UserSignin;
