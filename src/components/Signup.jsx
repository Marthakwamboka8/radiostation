import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [strength, setStrength] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const checkPasswordStrength = (password) => {
    if (password.length < 6) {
      setStrength("Weak");
    } else if (
      password.match(/[A-Z]/) &&
      password.match(/[0-9]/) &&
      password.match(/[!@#$%^&*]/)
    ) {
      setStrength("Strong");
    } else {
      setStrength("Medium");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!username || !email || !phone || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/signup`,
        {
          username,
          email,
          phone,
          password,
        }
      );

      setSuccess(response.data.message);

      setUsername("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
      setStrength("");

    } catch (err) {
      console.error(err);
      setError(
  err.response?.data?.message ||
  err.message ||
  "Unable to create account. Please try again."
);

console.log("SIGNUP ERROR:", err);
console.log("SERVER RESPONSE:", err.response?.data);
console.log("STATUS:", err.response?.status);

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
        <h2
          className="text-center mb-2"
          style={{
            color: "#8B5A00",
            fontWeight: "bold",
          }}
        >
          Create Your Account
        </h2>

        <p className="text-center text-muted mb-4">
          Join Rev. Isaiah Kinyanjui Ministries
        </p>

        {loading && (
          <div className="alert alert-warning">
            Creating your account...
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            {success}
          </div>
        )}

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="👤 Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            className="form-control mb-3"
            placeholder="✉ Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="tel"
            className="form-control mb-3"
            placeholder="📞 Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="password"
            className="form-control"
            placeholder="🔒 Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              checkPasswordStrength(e.target.value);
            }}
          />

          {password && (
            <small
              style={{
                color:
                  strength === "Weak"
                    ? "red"
                    : strength === "Medium"
                    ? "orange"
                    : "green",
              }}
            >
              Password Strength: {strength}
            </small>
          )}

          <input
            type="password"
            className="form-control mt-3 mb-4"
            placeholder="🔒 Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="submit"
            className="btn w-100"
            disabled={loading}
            style={{
              backgroundColor: "#C69214",
              color: "white",
              fontWeight: "bold",
              borderRadius: "30px",
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="text-center mt-4">
            Already have an account?{" "}
            <Link
              to="/signin"
              style={{
                color: "#8B5A00",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;