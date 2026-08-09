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

      // Save the logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // Save token if your backend provides one
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      alert("Login successful! ❤️");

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
    <section className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <div className="pr-header text-center">
              <h2>📖 Welcome Back</h2>

              <p>
                Sign in to continue your Bible journey.
              </p>
            </div>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="pr-form">

              <div>
                <label>Username</label>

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

              <div className="mt-3">

                <label>Password</label>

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
                className="btn btn-warning w-100 mt-4"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </button>

            </form>

            <div className="text-center mt-3">

              <p>
                Don't have an account?{" "}
                <Link to="/signup">
                  Create one
                </Link>
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default UserSignin;