import React from "react";
import AdminNavbar from "./AdminNavbar";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <>
        <AdminNavbar />
        
        <div className="container mt-5">

            <h2 className="mb-5 text-center">
                Rev. Isaiah Kinyanjui Admin Panel
            </h2>

            <div className="row">

                <div className="col-md-6 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h3>🙏 Prayer Requests</h3>

                        <p>
                            View, mark as prayed and manage all prayer requests.
                        </p>
                        <Link
    to="/admin/prayers"
    className="btn btn-dark"
>
                            Open Prayer Requests
                        </Link>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h3>📅 Programs</h3>

                        <p>
                            Add, edit and delete ministry programs.
                        </p>

                        <Link
                            to="/admin/programs"
                            className="btn btn-warning"
                        >
                            Open Programs
                        </Link>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h3>❤️ Donations</h3>

                        <p>
                            View and manage ministry donations.
                        </p>

                        <Link
                            to="/admin/donation"
                            className="btn btn-danger"
                        >
                            Open Donations
                        </Link>

                    </div>

                </div>

                <div className="col-md-6 mb-4">

                    <div className="card shadow p-4 text-center h-100">

                        <h3>📖 Daily Devotions</h3>

                        <p>
                            Add and update daily devotion messages.
                        </p>

                        <Link
                            to="/admin/devotions"
                            className="btn btn-success"
                        >
                            Open Devotions
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    </>
);


};

export default AdminDashboard;