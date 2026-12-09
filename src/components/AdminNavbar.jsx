import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const AdminNavbar = () => {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("admin");
        localStorage.removeItem("adminToken");

        navigate("/signin");

    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

            <div className="container-fluid">

                <span className="navbar-brand fw-bold">
                    Rev. Isaiah Kinyanjui Admin
                </span>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#adminNavbar"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="adminNavbar"
                >

                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/admin/dashboard"
                            >
                                Dashboard
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/admin/prayers"
                            >
                                Prayer Requests
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/admin/programs"
                            >
                                Programs
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/admin/sermons"
                            >
                                sermons
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink
                                className="nav-link"
                                to="/admin/donation"
                            >
                                Donations
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <button
                                className="btn btn-outline-warning ms-3"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    );

};

export default AdminNavbar;
