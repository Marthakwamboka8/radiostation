import React, { useEffect, useState } from "react";
import axios from "axios";

const Sermon = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
  try {
    const response = await axios.get(
      `${process.env.REACT_APP_API_URL}/api/sermons`
    );

    console.log("SERMON DATA:", response.data);

    setSermons(response.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="container py-5">
      {/* Hero */}
      <div className="text-center mb-5">
        <h1 className="fw-bold" style={{ color: "#D4A017" }}>
          Sermon Summaries
        </h1>

        <p className="text-muted">
          Be encouraged through the preached Word of God by
          Rev. Isaiah Kinyanjui.
        </p>
      </div>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-warning"></div>
        </div>
      ) : sermons.length === 0 ? (
        <div className="alert alert-light border text-center">
          No sermon summaries available yet.
        </div>
      ) : (
        <div className="row">
          {sermons.map((sermon) => (
            <div className="col-md-6 mb-4" key={sermon.id}>
              <div className="card border-0 shadow h-100 sermon-card">
                <div className="card-body p-4">
                  <small
                    className="fw-semibold"
                    style={{ color: "#D4A017" }}
                  >
                    {sermon.scripture}
                  </small>

                  <h4 className="fw-bold mt-2">
                    {sermon.title}
                  </h4>

                  <p className="text-muted mb-2">
                    {sermon.preacher}
                  </p>

                  <hr />

                  <p style={{ lineHeight: "1.8" }}>
                    {sermon.summary}
                  </p>

                  <div className="mt-3">
                    <small className="text-secondary">
                      {sermon.sermon_date &&
                        new Date(
                          sermon.sermon_date
                        ).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sermon;