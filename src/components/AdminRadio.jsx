import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminNavbar from "./AdminNavbar";

const AdminRadio = () => {
  const [radioPrograms, setRadioPrograms] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    presenter: "",
    description: "",
    recorded_date: "",
  });

  const [audioFile, setAudioFile] = useState(null);

  // ===============================
  // FETCH RADIO PROGRAMS
  // ===============================

  const fetchRadioPrograms = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/radio`
      );

      setRadioPrograms(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRadioPrograms();
  }, []);

  // ===============================
  // INPUT CHANGES
  // ===============================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ===============================
  // SUBMIT
  // ===============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!audioFile) {
      alert("Please choose an audio recording.");
      return;
    }

    const data = new FormData();

    data.append("title", formData.title);
    data.append("presenter", formData.presenter);
    data.append("description", formData.description);
    data.append("recorded_date", formData.recorded_date);
    data.append("audio", audioFile);

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/radio`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Radio program uploaded successfully!");

      setFormData({
        title: "",
        presenter: "",
        description: "",
        recorded_date: "",
      });

      setAudioFile(null);

      fetchRadioPrograms();

    }
catch (error) {
  console.log(error.response);
  console.log(error.response?.data);

  alert(JSON.stringify(error.response?.data));
}
  };

  // ===============================
  // DELETE
  // ===============================

  const deleteRadio = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this radio recording?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/api/radio/${id}`
      );

      fetchRadioPrograms();

    } catch (error) {
      console.error(error);
    }
  };
  console.log(process.env.REACT_APP_API_URL);

  return (
    <>
      <AdminNavbar />

      <div className="container py-5">

        <h2 className="fw-bold mb-4">
          📻 Radio Programs
        </h2>

        {/* =======================
            UPLOAD FORM
        ======================== */}

        <div className="card shadow mb-5">

          <div className="card-body p-4">

            <h4 className="mb-4">
              Upload New Recording
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Program Title
                </label>

                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Presenter
                </label>

                <input
                  type="text"
                  name="presenter"
                  className="form-control"
                  value={formData.presenter}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  name="description"
                  className="form-control"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Recording Date
                </label>

                <input
                  type="date"
                  name="recorded_date"
                  className="form-control"
                  value={formData.recorded_date}
                  onChange={handleChange}
                />
              </div>

              {/* BROWSE AUDIO */}

              <div className="mb-4">
                <label className="form-label">
                  Browse Audio Recording
                </label>

                <input
                  type="file"
                  accept="audio/*"
                  className="form-control"
                  onChange={(e) =>
                    setAudioFile(e.target.files[0])
                  }
                  required
                />

                {audioFile && (
                  <small className="text-success">
                    Selected: {audioFile.name}
                  </small>
                )}
              </div>

              <button
                className="btn btn-warning px-4"
                type="submit"
              >
                Upload Recording
              </button>

            </form>

          </div>

        </div>

        {/* =======================
            RECORDED PROGRAMS
        ======================== */}

        <h4 className="mb-3">
          Recorded Radio Programs
        </h4>

        {radioPrograms.length === 0 ? (

          <div className="alert alert-info">
            No recordings uploaded yet.
          </div>

        ) : (

          <div className="row">

            {radioPrograms.map((radio) => (

              <div
                className="col-md-6 mb-4"
                key={radio.id}
              >

                <div className="card shadow h-100">

                  <div className="card-body">

                    <h5>{radio.title}</h5>

                    <p className="text-muted">
                      {radio.presenter}
                    </p>

                    <p>{radio.description}</p>
                    <audio controls className="w-100">
  <source
    src={radio.audio_url}
    type="audio/mpeg"
  />
  Your browser does not support the audio element.
</audio>

                  

                    <button
                      className="btn btn-danger btn-sm mt-3"
                      onClick={() =>
                        deleteRadio(radio.id)
                      }
                    >
                      Delete
                    </button>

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

export default AdminRadio;