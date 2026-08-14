import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check if a user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Updates navbar after login/logout
    const syncUser = () => {
      const currentUser = localStorage.getItem("user");
      setUser(currentUser ? JSON.parse(currentUser) : null);
    };

    window.addEventListener("storage", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <section className="row">
      <div className="col-12">
        <nav className="navbar navbar-expand-lg custom-navbar">
          <div className="container">

            {/* Logo */}
            <Link
              className="navbar-brand text-warning fw-bold fs-3"
              to="/"
            >
              📻 Rev. Isaiah Kinyanjui
            </Link>

            {/* Mobile Toggle */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarCollapse"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className="collapse navbar-collapse"
              id="navbarCollapse"
            >
              {/* Center Navigation */}
              <div className="navbar-nav mx-auto">

                <Link className="nav-link" to="/">Home</Link>

                <Link className="nav-link" to="/radio">
                  Live Radio
                </Link>

                <Link className="nav-link" to="/bible">
                  Bible
                </Link>

                <Link className="nav-link" to="/sermons">
                  Sermons
                </Link>

                <Link className="nav-link" to="/programs">
                  Programs
                </Link>

                <Link className="nav-link" to="/Prayerrequest">
                  Prayer
                </Link>

                <Link className="nav-link" to="/donate">
                  Donate
                </Link>

                {user && (
                  <Link
                    to="/profile"
                    className="nav-link"
                    title="My Profile"
                  >
                    👤
                  </Link>
                )}
              </div>

              {/* Right Side */}
              <div className="d-flex align-items-center gap-2">

                {user ? (
                  <>
                    <span className="text-light fw-semibold">
                      Welcome, {user.username}
                    </span>

                    <button
                      className="btn btn-warning rounded-pill px-4"
                      onClick={logout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/signup"
                      className="btn btn-outline-warning rounded-pill"
                    >
                      Sign Up
                    </Link>

                    <Link
                      to="/signin"
                      className="btn btn-warning rounded-pill px-4"
                    >
                      Sign In
                    </Link>

                    <Link
                      to="/adminlogin"
                      className="btn btn-outline-light rounded-pill"
                    >
                      Admin
                    </Link>
                  </>
                )}

              </div>

            </div>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default Navbar;