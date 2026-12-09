
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => {
      try {
        const storedUser = localStorage.getItem("user");
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        setUser(null);
      }
    };

    syncUser();

    window.addEventListener("storage", syncUser);
    window.addEventListener("userChanged", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("userChanged", syncUser);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  const closeMenu = () => {
    const menu = document.getElementById("navbarCollapse");

    if (menu?.classList.contains("show")) {
      window.bootstrap?.Collapse
        ?.getOrCreateInstance(menu)
        ?.hide();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg ministry-navbar">
      <div className="container">

        {/* Ministry Brand */}
        <Link
          className="navbar-brand ministry-brand"
          to="/"
          onClick={closeMenu}
        >
          <span className="brand-name">Rev. Isaiah Kinyanjui</span>
          <span className="brand-subtitle">MINISTRIES</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="navbar-toggler ministry-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
          aria-controls="navbarCollapse"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div
          className="collapse navbar-collapse"
          id="navbarCollapse"
        >
          <div className="navbar-nav mx-auto ministry-nav-links">

            <Link className="nav-link" to="/" onClick={closeMenu}>
              Home
            </Link>

            <Link className="nav-link" to="/radio" onClick={closeMenu}>
              Live Radio
            </Link>

            <Link className="nav-link" to="/bible" onClick={closeMenu}>
              Bible
            </Link>

            <Link className="nav-link" to="/sermon" onClick={closeMenu}>
              Sermons
            </Link>

            <Link className="nav-link" to="/programs" onClick={closeMenu}>
              Programs
            </Link>

            <Link
              className="nav-link"
              to="/Prayerrequest"
              onClick={closeMenu}
            >
              Prayer
            </Link>

            <Link className="nav-link" to="/donate" onClick={closeMenu}>
              Donate
            </Link>

          </div>

          {/* Account Actions */}
          <div className="ministry-account">

            {user ? (
              <>
                <Link
                  to="/profile"
                  className="account-profile"
                  onClick={closeMenu}
                >
                  <FaUserCircle />
                  <span>{user.username || "My Account"}</span>
                </Link>

                <button
                  className="account-button logout-button"
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="account-button signup-button"
                  onClick={closeMenu}
                >
                  Sign Up
                </Link>

                <Link
                  to="/signin"
                  className="account-button signin-button"
                  onClick={closeMenu}
                >
                  Sign In
                </Link>
              </>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
