import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";


const AdminDonation = () => {

    const [donations, setDonations] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchDonations();
    }, []);

    const fetchDonations = async () => {

        try {

            const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/prayer-requests`);
                

            setDonations(response.data);

        } catch (error) {

            console.error(error);
            alert("Failed to load donations.");

        }

    };

    const verifyDonation = async (id) => {

        try {

            await axios.put(
                `${process.env.REACT_APP_API_URL}/api/donations/${id}`
            );

            fetchDonations();

        } catch (error) {

            console.error(error);
            alert("Failed to verify donation.");

        }

    };

    const deleteDonation = async (id) => {

        if (!window.confirm("Delete this donation?")) return;

        try {

            await axios.delete(
                `${process.env.REACT_APP_API_URL}/api/donations/${id}`
            );

            fetchDonations();

        } catch (error) {

            console.error(error);
            alert("Failed to delete donation.");

        }

    };

    const filteredDonations = donations.filter((donation) =>

        (donation.donor_name || "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        donation.phone
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        donation.mpesa_code
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    const totalAmount = donations.reduce(
        (sum, donation) => sum + Number(donation.amount),
        0
    );

    const verified = donations.filter(
        d => d.status === "Verified"
    ).length;

    const pending = donations.length - verified;

    return (
        <>
        <AdminNavbar />

        <div className="admin-donation-page">

            <h2 className="page-title">
                ❤️ Donation Management
            </h2>

            <div className="stats">

                <div className="stat-card">

                    <h5>Total Donations</h5>

                    <h2>{donations.length}</h2>

                </div>

                <div className="stat-card">

                    <h5>Total Received</h5>

                    <h2>KES {totalAmount.toLocaleString()}</h2>

                </div>

                <div className="stat-card">

                    <h5>Pending</h5>

                    <h2>{pending}</h2>

                </div>

                <div className="stat-card">

                    <h5>Verified</h5>

                    <h2>{verified}</h2>

                </div>

            </div>

            <input
                className="search-box"
                placeholder="Search donor, phone or M-Pesa code..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
            />

            <div className="table-responsive">

                <table className="table donation-table">

                    <thead>

                        <tr>

                            <th>Name</th>
                            <th>Phone</th>
                            <th>Amount</th>
                            <th>Purpose</th>
                            <th>M-Pesa Code</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredDonations.map((donation)=>(

                            <tr key={donation.id}>

                                <td>{donation.donor_name || "Anonymous"}</td>

                                <td>{donation.phone}</td>

                                <td>
                                    KES {Number(donation.amount).toLocaleString()}
                                </td>

                                <td>{donation.purpose}</td>

                                <td>{donation.mpesa_code}</td>

                                <td>

                                    {donation.status==="Verified" ? (

                                        <span className="verified">
                                            Verified
                                        </span>

                                    ):(
                                        <span className="pending">
                                            Pending
                                        </span>
                                    )}

                                </td>

                                <td>
                                    {new Date(
                                        donation.donated_at
                                    ).toLocaleDateString()}
                                </td>

                                <td>

                                    {donation.status !== "Verified" && (

                                        <button
                                            className="verify-btn"
                                            onClick={() =>
                                                verifyDonation(donation.id)
                                            }
                                        >
                                            ✔ Verify
                                        </button>

                                    )}

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            deleteDonation(donation.id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    </>);

};

export default AdminDonation;