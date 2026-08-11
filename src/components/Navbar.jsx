import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    setUser(loggedUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <section className="row">
      <div className="col-12">

        <nav className="navbar navbar-expand-lg custom-navbar">

          <div className="container">

            {/* Website Name */}
            <Link
              className="navbar-brand text-warning fw-bold fs-3"
              to="/"
            >
              📻 Rev. Isaiah Kinyanjui
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="navbar-toggler"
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

              <div className="navbar-nav mx-auto">

                <Link className="nav-link" to="/">
                  Home
                </Link>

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

                {/* Instagram-style profile button */}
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

              {/* Right side buttons */}
              <div className="d-flex align-items-center gap-2">

                {user ? (
                  <>
                    {/* Username */}
                    <Link
                      to="/profile"
                      className="text-light me-2 text-decoration-none"
                    >
                      Welcome, {user.username}
                    </Link>

                    {/* Logout */}
                    <button
                      className="btn btn-warning rounded-pill px-4"
                      onClick={logout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    {/* Signup */}
                    <Link
                      to="/signup"
                      className="btn btn-outline-warning rounded-pill"
                    >
                      Sign up
                    </Link>

                    {/* User Signin */}
                    <Link
                      to="/signin"
                      className="btn btn-outline-warning rounded-pill"
                    >
                      Sign In
                    </Link>

                    {/* Admin Signin */}
                    <Link
                      to="/adminlogin"
                      className="btn btn-outline-warning rounded-pill"
                    >
                      Admin Sign In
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