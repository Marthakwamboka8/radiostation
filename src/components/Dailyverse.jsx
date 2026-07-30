import React from "react";
import { FaBible, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DailyVerse = () => {
  const navigate = useNavigate();

  return (
    <section className="py-5 bg-light">
      <div className="container">

        <div className="text-center mb-5">
          <span className="badge bg-warning text-dark px-3 py-2">
            📖 DAILY VERSE
          </span>

          <h2 className="fw-bold mt-3">
            God's Word for Today
          </h2>

          <p className="text-muted">
            Spend a few moments reflecting on today's Scripture.
          </p>
        </div>

        <div
          className="card border-0 shadow-lg mx-auto"
          style={{
            maxWidth: "900px",
            borderRadius: "20px",
          }}
        >
          <div className="card-body p-5">

            <div className="row align-items-center">

              <div className="col-md-2 text-center">

                <div
                  className="rounded-circle bg-warning d-inline-flex justify-content-center align-items-center"
                  style={{
                    width: "90px",
                    height: "90px",
                  }}
                >
                  <FaBible size={40} color="#fff" />
                </div>

              </div>

              <div className="col-md-10">

                <h3 className="fw-bold">
                  Jeremiah 29:11
                </h3>

                <p
                  className="lead fst-italic mt-3"
                  style={{ color: "#555" }}
                >
                  “For I know the plans I have for you,” declares the Lord,
                  “plans to prosper you and not to harm you, plans to give
                  you hope and a future.”
                </p>

                <button
                  className="btn btn-warning mt-3"
                  onClick={() => navigate("/bible")}
                >
                  Read Full Chapter
                  <FaArrowRight className="ms-2" />
                </button>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default DailyVerse;