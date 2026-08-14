import React from "react";
import DailyVerses from "../data/dailyVerses";
import { useNavigate } from "react-router-dom";
import {
  FaPlayCircle,
  FaBible,
  FaPray,
  FaBroadcastTower,
  FaCalendarAlt,
  FaHeart,
} from "react-icons/fa";

const Hero = () => {
  const navigate = useNavigate();
  const today = new Date();

const dayOfYear = Math.floor(
  (today - new Date(today.getFullYear(), 0, 0)) /
    (1000 * 60 * 60 * 24)
);

const todaysVerse =
  DailyVerses[dayOfYear % DailyVerses.length];

  return (
   <section
  className="hero-section text-white py-5"
  style={{
    minHeight: "100vh",
    backgroundImage:
      "linear-gradient(rgba(10,10,10,.65), rgba(10,10,10,.65)), url('/images/cross.avif')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="container">

    {/* ================= HERO ================= */}

    <div className="text-center py-5">

      <span className="badge bg-danger px-2 py-2 fs-6 mb-4">
        🔴 CATCH US LIVE AT KAMEME FM EVERY MORNING FROM 5AM
      </span>

      <h1 className="display-3 fw-bold mb-4">
        Rev. Isaiah Kinyanjui Ministries
      </h1>

      <p
        className="lead mx-auto"
        style={{ maxWidth: "750px" }}
      >
        Sharing God's Word through
        <strong> Recorded radio</strong>,
        <strong> Bible Teaching</strong>,
        <strong> Worship</strong>, and
        <strong> Prayer.</strong>
      </p>

      <div className="d-flex justify-content-center flex-wrap gap-3 mt-5">

        <button
          className="btn btn-warning btn-lg rounded-pill px-4"
          onClick={() => navigate("/radio")}
        >
          <FaPlayCircle className="me-2" />
          Radio recordings
        </button>

        <button
          className="btn btn-outline-light btn-lg rounded-pill px-4"
          onClick={() => navigate("/bible")}
        >
          <FaBible className="me-2" />
          Read Bible
        </button>

        <button
          className="btn btn-light btn-lg rounded-pill px-4"
          onClick={() => navigate("/Prayerrequest")}
        >
          <FaPray className="me-2" />
          Prayer Request
        </button>

      </div>

    </div>

    {/* ================= DAILY DEVOTIONAL ================= */}

    <div className="row justify-content-center mb-5">

      <div className="col-lg-12">

        <div
          className=" shadow-lg"
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(18px)",
            borderRadius: "25px",
            border: "1px solid rgba(255,255,255,0.2)",
          }}
        >

          <div className="card-body p-5 text-white">

            <div className="text-center">

              <span className="badge bg-warning text-dark px-3 py-2 mb-3">
                📖 Daily Devotional
              </span>

              <h3 className="fw-bold">
                {todaysVerse.reference}
              </h3>

              <p
                className="fst-italic mt-4"
                style={{
                  lineHeight: "1.9",
                  fontSize: "1.1rem",
                }}
              >
                "{todaysVerse.verse}"
              </p>

            </div>

            <div
              className="mt-4 p-4 rounded"
              style={{
                background: "rgba(255,255,255,0.08)",
              }}
            >
              <h5 className="text-warning">
                🌱 Today's Reflection
              </h5>

              <p className="mb-0">
                {todaysVerse.reflection}
              </p>

            </div>
             <div
              className="mt-4 p-4 rounded"
              style={{
                background: "rgba(255,255,255,0.08)",
              }}
            >
              <h5 className="text-warning">
                🏋️ Today's challenge
              </h5>

              <p className="mb-0">
                {todaysVerse.challenge}
              </p>

            </div>

      

            <hr className="my-5 text-white" />

            <div className="text-center">

              <h5 className="text-warning">
                📅 Next Live Service
              </h5>

              <p className="mb-0">
                <strong>Sunday Worship</strong>
                <br />
                Every Sunday
                <br />
                9:00 AM
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

    {/* ================= QUICK NAVIGATION ================= */}

    <div className="row text-center g-4 pb-4">

      <div className="col-lg-2 col-md-4 col-6">
        <button
          className="btn btn-light w-100 p-4 shadow rounded-4"
          onClick={() => navigate("/radio")}
        >
          <FaBroadcastTower size={30} />
          <h6 className="mt-3">Radio</h6>
        </button>
      </div>

      <div className="col-lg-2 col-md-4 col-6">
        <button
          className="btn btn-light w-100 p-4 shadow rounded-4"
          onClick={() => navigate("/bible")}
        >
          <FaBible size={30} />
          <h6 className="mt-3">Bible</h6>
        </button>
      </div>

      <div className="col-lg-2 col-md-4 col-6">
        <button
          className="btn btn-light w-100 p-4 shadow rounded-4"
          onClick={() => navigate("/sermon")}
        >
          🎙
          <h6 className="mt-3">Sermons</h6>
        </button>
      </div>

      <div className="col-lg-2 col-md-4 col-6">
        <button
          className="btn btn-light w-100 p-4 shadow rounded-4"
          onClick={() => navigate("/Programs")}
        >
          <FaCalendarAlt size={30} />
          <h6 className="mt-3">Programs</h6>
        </button>
      </div>

      <div className="col-lg-2 col-md-4 col-6">
        <button
          className="btn btn-light w-100 p-4 shadow rounded-4"
          onClick={() => navigate("/Prayerrequest")}
        >
          <FaPray size={30} />
          <h6 className="mt-3">Prayer Request</h6>
        </button>
      </div>

      <div className="col-lg-2 col-md-4 col-6">
        <button
          className="btn btn-warning w-100 p-4 shadow rounded-4"
          onClick={() => navigate("/donate")}
        >
          <FaHeart size={30} />
          <h6 className="mt-3">Donate</h6>
        </button>
      </div>

    </div>

  </div>
</section>
);
};

export default Hero;