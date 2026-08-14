import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

const AdminSermons = () => {
  const [sermons, setSermons] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    preacher: "Rev. Isaiah Kinyanjui",
    scripture: "",
    summary: "",
    sermon_date: "",
  });

  // ==========================
  // FETCH SERMONS
  // ==========================

  const fetchSermons = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/sermons`
      );
      setSermons(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchSermons();
  }, []);

  // ==========================
  // HANDLE INPUT
  // ==========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // PUBLISH SERMON
  // ==========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/sermons`,
        formData
      );

      alert("📖 Sermon published successfully!");

      setFormData({
        title: "",
        preacher: "Rev. Isaiah Kinyanjui",
        scripture: "",
        summary: "",
        sermon_date: "",
      });

      fetchSermons();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to publish sermon.");
    }
  };

  // ==========================
  // DELETE SERMON
  // ==========================

  const deleteSermon = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this sermon?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/api/sermons/${id}`
      );

      fetchSermons();
    } catch (error) {
      console.error(error);
      alert("Failed to delete sermon.");
    }
  };

  return (
    <>
      <AdminNavbar />

      <div className="container py-5">
        <h2 className="fw-bold mb-4">
          📖 Sermon Summaries CMS
        </h2>

        {/* Add Sermon */}

        <div className="card shadow mb-5">
          <div className="card-body p-4">
            <h4 className="mb-4">Add New Sermon</h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Sermon Title</label>

                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Key Scripture</label>

                <input
                  type="text"
                  className="form-control"
                  name="scripture"
                  placeholder="Hebrews 11:1"
                  value={formData.scripture}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Preacher</label>

                <input
                  type="text"
                  className="form-control"
                  name="preacher"
                  value={formData.preacher}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Sermon Summary</label>

                <textarea
                  rows="6"
                  className="form-control"
                  name="summary"
                  placeholder="Write a concise summary of the sermon..."
                  value={formData.summary}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Sermon Date</label>

                <input
                  type="date"
                  className="form-control"
                  name="sermon_date"
                  value={formData.sermon_date}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="btn btn-warning px-4"
              >
                Publish Sermon
              </button>
            </form>
          </div>
        </div>

        {/* Published Sermons */}

        <h4 className="mb-3">Published Sermons</h4>

        {sermons.length === 0 ? (
          <div className="alert alert-info">
            No sermons have been published yet.
          </div>
        ) : (
          <div className="row">
            {sermons.map((sermon) => (
              <div
                className="col-md-6 mb-4"
                key={sermon.id}
              >
                <div className="card shadow h-100">
                  <div className="card-body">
                    <h5 className="fw-bold">
                      {sermon.title}
                    </h5>

                    <p className="text-warning fw-semibold mb-1">
                      {sermon.scripture}
                    </p>

                    <small className="text-muted">
                      {sermon.preacher}
                    </small>

                    <hr />

                    <p>{sermon.summary}</p>

                    <small className="text-secondary">
                      {sermon.sermon_date
                        ? new Date(
                            sermon.sermon_date
                          ).toLocaleDateString()
                        : "No date"}
                    </small>

                    <div className="mt-3">
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteSermon(sermon.id)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminSermons;