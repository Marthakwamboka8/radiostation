
import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [strength, setStrength] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const checkPasswordStrength = (value) => {
    if (value.length < 6) {
      setStrength("Weak");
    } else if (
      /[A-Z]/.test(value) &&
      /[0-9]/.test(value) &&
      /[!@#$%^&*]/.test(value)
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

    if (
      !username.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !password ||
      !confirmPassword
    ) {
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
          username: username.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        }
      );

      setSuccess(
        response.data.message ||
        "Your account has been created successfully."
      );

      setUsername("");
      setEmail("");
      setPhone("");
      setPassword("");
      setConfirmPassword("");
      setStrength("");
      setShowPassword(false);
      setShowConfirmPassword(false);

    } catch (err) {
      console.error("SIGNUP ERROR:", err);

      setError(
        err.response?.data?.message ||
        "Unable to create your account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const EyeIcon = ({ visible }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {visible ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 002.8 2.8" />
          <path d="M9.9 5.2A11 11 0 0121 12s-3 7-9 7a9 9 0 01-4.1-1" />
          <path d="M6.2 6.2C3.9 7.8 3 12 3 12s1.5 3.5 5 5.5" />
        </>
      ) : (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );

  return (
    <main className="signup-page">
      <div className="signup-overlay">
        <div className="signup-card">

          <div className="signup-header">
            <span className="signup-label">
              REV. ISAIAH KINYANJUI MINISTRIES
            </span>

            <h1>Create your account</h1>

            <p>
              Join our community and stay connected
              with our ministry.
            </p>
          </div>

          {success && (
            <div className="signup-message success-message" role="status">
              {success}
            </div>
          )}

          {error && (
            <div className="signup-message error-message" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="signup-field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="phone">Phone number</label>
              <input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                required
              />
            </div>

            {/* Password */}
            <div className="signup-field">
              <label htmlFor="password">Password</label>

              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    checkPasswordStrength(e.target.value);
                  }}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              {password && (
                <div className="password-strength">
                  <div className="strength-track">
                    <div
                      className={`strength-fill ${strength.toLowerCase()}`}
                    />
                  </div>

                  <span className={`strength-text ${strength.toLowerCase()}`}>
                    Password strength: {strength}
                  </span>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="signup-field">
              <label htmlFor="confirmPassword">Confirm password</label>

              <div className="password-input-wrapper">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                  aria-pressed={showConfirmPassword}
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="signup-button"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>

          </form>

          <div className="signup-footer">
            <span>Already have an account?</span>
            <Link to="/signin">Sign in</Link>
          </div>

          <div className="signup-bottom-note">
            By creating an account, you join our ministry community.
          </div>

        </div>
      </div>
    </main>
  );
};

export default Signup;
