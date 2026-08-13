import React, { useEffect, useState } from "react";
import axios from "axios";

const Radio = () => {
  const [radioPrograms, setRadioPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRadioPrograms();
  }, []);

  const fetchRadioPrograms = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/radio`
      );

      setRadioPrograms(response.data);
    } catch (error) {
      console.error("Failed to load radio programs:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="radio-page">

      {/* Hero */}
     <section
  className="radio-hero"
  style={{
    backgroundImage:
      "linear-gradient(rgba(40,25,0,.78), rgba(0,0,0,.85)), url('/images/cross.avif')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  <div className="container text-center text-white">
    <span className="badge bg-warning text-dark mb-3">
      LIVE LIBRARY
    </span>

    <h1 className="display-4 fw-bold">
      📻 Rev. Isaiah Kinyanjui Radio
    </h1>

    <p className="lead">
      Listen to previously recorded radio programs anytime, anywhere.
    </p>
  </div>
</section>

      {/* Recordings */}
      <div className="container py-5">

        <h3 className="fw-bold mb-4">
          Latest Recordings
        </h3>

        {loading ? (

          <div className="text-center py-5">
            <div className="spinner-border text-warning"></div>
            <p className="mt-3">Loading recordings...</p>
          </div>

        ) : radioPrograms.length === 0 ? (

          <div className="alert alert-info text-center">
            No radio recordings available yet.
          </div>

        ) : (

          <div className="row">

            {radioPrograms.map((radio) => (

              <div className="col-md-6 col-lg-4 mb-4" key={radio.id}>

                <div className="card shadow border-0 h-100 radio-card">

                  <div className="radio-cover d-flex align-items-center justify-content-center">
                    <span className="display-3">🎙️</span>
                  </div>

                  <div className="card-body d-flex flex-column">

                    <small className="text-muted">
                      {radio.recorded_date
                        ? new Date(radio.recorded_date).toLocaleDateString()
                        : "Recent Recording"}
                    </small>

                    <h5 className="fw-bold mt-2">
                      {radio.title}
                    </h5>

                    <p className="text-muted">
                      {radio.presenter || "Rev. Isaiah Kinyanjui"}
                    </p>

                    <p className="flex-grow-1">
                      {radio.description}
                    </p>

                    <audio controls className="w-100 mt-3">
                      <source
                        src={`${process.env.REACT_APP_API_URL}${radio.audio_url}`}
                        type="audio/mpeg"
                      />
                      Your browser does not support audio.
                    </audio>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Radio;