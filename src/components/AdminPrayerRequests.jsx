import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

const AdminPrayerRequests = () => {
    console.log("AdminPrayerRequests loaded");

    const [requests, setRequests] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchPrayerRequests();
    }, []);

    const fetchPrayerRequests = async () => {

        try {

            const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/prayer-requests`);
            console.log(response.data);

            if (Array.isArray(response.data)) {
                setRequests(response.data);
            } else {
                console.error("Unexpected data received from the server.");
                alert("Unexpected data received from the server.");
            }

        } catch (error) {

            console.log(error);

            alert("Failed to load prayer requests.");

        }

    };

    const markAsPrayed = async (id) => {

        try {

            await axios.put(
                `${process.env.REACT_APP_API_URL}/api/prayer-requests/${id}`
            );

            fetchPrayerRequests();

        } catch (error) {

            console.error(error);

            alert("Failed to update prayer request.");

        }

    };

    const deletePrayerRequest = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this prayer request?"
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(
                `${process.env.REACT_APP_API_URL}/api/prayer-requests/${id}`
            );

            fetchPrayerRequests();

        } catch (error) {

            console.error(error);

            alert("Failed to delete prayer request.");

        }

    };

    // Statistics

    const totalRequests = requests.length;

    const prayedRequests = requests.filter(
        request => request.status === "Prayed"
    ).length;

    const pendingRequests = totalRequests - prayedRequests;

    // Search Filter
    const filteredRequests = requests.filter((request) => {

    const name = (request.name || "").toLowerCase();
    const category = (request.category || "").toLowerCase();
    const email = (request.email || "").toLowerCase();

    return (
        name.includes(search.toLowerCase()) ||
        category.includes(search.toLowerCase()) ||
        email.includes(search.toLowerCase())
    );

});
return (
    <>
        <AdminNavbar />
        
        <div className="container mt-5">

            <h2 className="mb-4 text-center">
                🙏 Prayer Request Management
            </h2>

            {/* Statistics */}

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h5>Total Requests</h5>

                            <h2>{totalRequests}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h5>Pending</h5>

                            <h2 className="text-warning">
                                {pendingRequests}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h5>Prayed</h5>

                            <h2 className="text-success">
                                {prayedRequests}
                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Search */}

            <input

                type="text"

                className="form-control mb-4"

                placeholder="🔍 Search by name, email or category..."

                value={search}

                onChange={(e) => setSearch(e.target.value)}

            />

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Category</th>

                            <th>Prayer Request</th>

                            <th>Private</th>

                            <th>Status</th>

                            <th>Date</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredRequests.length === 0 ? (

                            <tr>

                                <td
                                    colSpan="8"
                                    className="text-center py-4"
                                >

                                    No prayer requests found.

                                </td>

                            </tr>

                        ) : (

                            filteredRequests.map((request) => (

                                <tr key={request.id}>

                                    <td>{request.name}</td>

                                    <td>
                                        {request.email || "-"}
                                    </td>

                                    <td>{request.category}</td>

                                    <td>{request.prayer_request || "-"}</td>

                                    <td>

                                        {request.is_private
                                            ? "Yes"
                                            : "No"}

                                    </td>

                                    <td>

                                        {request.status === "Prayed" ? (

                                            <span className="badge bg-success">
                                                Prayed
                                            </span>

                                        ) : (

                                            <span className="badge bg-warning text-dark">
                                                Pending
                                            </span>

                                        )}

                                    </td>

                                    <td>
                                        {request.submitted_at
    ? new Date(request.submitted_at).toLocaleDateString()
    : "-"}


                                    </td>

                                    <td>

                                        {request.status !== "Prayed" && (

                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() =>
                                                    markAsPrayed(
                                                        request.id
                                                    )
                                                }
                                            >
                                                ✔ Prayed
                                            </button>

                                        )}

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                deletePrayerRequest(
                                                    request.id
                                                )
                                            }
                                        >
                                            🗑 Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    </>
);

};

export default AdminPrayerRequests;