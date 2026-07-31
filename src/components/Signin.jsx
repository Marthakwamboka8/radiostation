import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await axios.post(
        '${process.env.REACT_APP_API_URL}/api/admin/login',
        {
          username,
          password,
        }
      );

      localStorage.setItem(
        "admin",
        JSON.stringify(response.data.admin)
      );

      setMessage("Login successful!");

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 1000);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Invalid username or password."
      );
    }

    setLoading(false);
  };

  return (
    <section className="pr">
      <div className="pr-container">

        <div className="pr-header">
          <h5 className="station-name">
            📻 Rev. Isaiah Kinyanjui Ministries
          </h5>

          <h2>Administrator Login</h2>

          <p>
            Sign in to manage prayer requests and ministry activities.
          </p>
        </div>

        <form className="pr-form" onSubmit={handleSubmit}>

          {loading && (
            <div className="alert alert-warning">
              Signing in...
            </div>
          )}

          {message && (
            <div className="alert alert-success">
              {message}
            </div>
          )}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <div>
            <label>Username</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              required
            />
          </div>

          <div className="mt-3">
            <label>Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 mt-4"
          >
            Login
          </button>

        </form>

      </div>
    </section>
  );
};

export default Signin;