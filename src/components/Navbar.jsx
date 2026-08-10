
import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom";


const Navbar = () => {
    const [user, setUser] = useState(null);
    useEffect(() => {
        const loggeduser = JSON.parse(localStorage.getItem("user"));
        setUser(loggeduser);
    }, []);
    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    }

    return (

<section className="row">
  <div className="col-12">

    <nav className="navbar navbar-expand-lg custom-navbar">

      <div className="container">

        <Link className="navbar-brand text-warning fw-bold fs-3" to="/">
          📻 Rev. Isaiah Kinyanjui
        </Link>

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

          </div>

          <div className="d-flex align-items-center gap-2">

            {user ? (
              <>
                <span className="text-light me-3">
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
                  Sign up
                </Link>
                <Link
                  to="/signin"
                  className="btn btn-outline-warning rounded-pill"
                >
                  Sign In
                </Link>
                   <Link
                  to="/adminlogin"
                  className="btn btn-outline-warning rounded-pill"
                >
                 admin Sign In
                </Link>
              </>
            )}

          </div>

        </div>

      </div>

    </nav>

  </div>
</section>



    )
}

export default Navbar