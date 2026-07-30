import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

const AdminPrograms = () => {
    console.log("AdminPrograms component loaded");

    const [programs, setPrograms] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        day: "",
        start_time: "",
        end_time: "",
        description: "",
        location: "",
        featured: false,
        active: true
    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchPrograms();
    }, []);

    const fetchPrograms = async () => {

        try {

            const response = await axios.get(
                "http://localhost:5000/api/programs"
            );

            setPrograms(response.data);

        } catch (error) {

            console.error(error);

            alert("Failed to load programs.");

        }

    };

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (editingId) {

                await axios.put(
                    `http://localhost:5000/api/programs/${editingId}`,
                    formData
                );

                alert("Program updated successfully.");

            } else {

                await axios.post(
                    "http://localhost:5000/api/programs",
                    formData
                );

                alert("Program added successfully.");

            }

            setFormData({
                title: "",
                day: "",
                start_time: "",
                end_time: "",
                description: "",
                location: "",
                featured: false,
                active: true
            });

            setEditingId(null);

            fetchPrograms();

        } catch (error) {

            console.error(error);

            alert("Something went wrong.");

        }

    };

    const editProgram = (program) => {

        setEditingId(program.id);

        setFormData({
            title: program.title,
            day: program.day,
            start_time: program.start_time,
            end_time: program.end_time,
            description: program.description,
            location: program.location,
            featured: Boolean(program.featured),
            active: Boolean(program.active)
        });

    };

    const deleteProgram = async (id) => {

        const confirmDelete = window.confirm(
            "Delete this program?"
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(
                `http://localhost:5000/api/programs/${id}`
            );

            fetchPrograms();

        } catch (error) {

            console.error(error);

            alert("Unable to delete program.");

        }

    };
    return (
    <>
        <AdminNavbar />
        <div className="container mt-5">

            <h2 className="mb-4">
                Ministry Programs
            </h2>
            <form
    onSubmit={handleSubmit}
    className="program-form"
>

    <h3 className="form-title">
        📅 Ministry Program Details
    </h3>

    <div className="mb-3">

        <label className="form-label">
            Program Title
        </label>

        <input
            className="form-control admin-input"
            placeholder="e.g Sunday Worship Service"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
        />

    </div>

    <div className="mb-3">

        <label className="form-label">
            Day
        </label>

        <select
            className="form-select admin-input"
            name="day"
            value={formData.day}
            onChange={handleChange}
            required
        >
            <option value="">Select Day</option>
            <option>Sunday</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
        </select>

    </div>

    <div className="row">

        <div className="col-md-6">

            <label className="form-label">
                ⏰ Start Time
            </label>

            <input
                type="time"
                className="form-control admin-input"
                name="start_time"
                value={formData.start_time}
                onChange={handleChange}
                required
            />

        </div>

        <div className="col-md-6">

            <label className="form-label">
                ⏰ End Time
            </label>

            <input
                type="time"
                className="form-control admin-input"
                name="end_time"
                value={formData.end_time}
                onChange={handleChange}
                required
            />

        </div>

    </div>

    <div className="mt-3">

        <label className="form-label">
            📍 Location
        </label>

        <input
            className="form-control admin-input"
            placeholder="Church Auditorium"
            name="location"
            value={formData.location}
            onChange={handleChange}
        />

    </div>

    <div className="mt-3">

        <label className="form-label">
            📝 Description
        </label>

        <textarea
            rows="5"
            className="form-control admin-input"
            placeholder="Describe this ministry program..."
            name="description"
            value={formData.description}
            onChange={handleChange}
        />

    </div>

    <div className="row mt-4">

        <div className="col-md-6">

            <div className="form-check">

                <input
                    type="checkbox"
                    className="form-check-input"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                />

                <label className="form-check-label">
                    ⭐ Featured Program
                </label>

            </div>

        </div>

        <div className="col-md-6">

            <div className="form-check">

                <input
                    type="checkbox"
                    className="form-check-input"
                    name="active"
                    checked={formData.active}
                    onChange={handleChange}
                />

                <label className="form-check-label">
                    ✅ Active
                </label>

            </div>

        </div>

    </div>

    <button
        type="submit"
        className="btn submit-program-btn mt-4"
    >
        {editingId ? "✏ Update Program" : "➕ Add Program"}
    </button>

</form>


            <table className="table table-bordered">

                <thead className="table-dark">

                    <tr>

                        <th>Program</th>

                        <th>Day</th>

                        <th>Time</th>

                        <th>Location</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {programs.map((program) => (

                        <tr key={program.id}>

                            <td>{program.title}</td>

                            <td>{program.day}</td>

                            <td>
                                {program.start_time} - {program.end_time}
                            </td>

                            <td>{program.location}</td>

                            <td>
                                {program.active ? "Active" : "Hidden"}
                            </td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => editProgram(program)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteProgram(program.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    </>
);

};

export default AdminPrograms;