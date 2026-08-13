import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import AdminNavbar from "./AdminNavbar";
import {
  FaPrayingHands,
  FaDonate,
  FaCalendarAlt,
  FaBookOpen,
  FaChurch,
  FaBell,
  FaArrowRight,
  FaBroadcastTower,
} from "react-icons/fa";


const AdminDashboard = () => {

  // ==============================
  // STATE
  // ==============================

  const [donations, setDonations] = useState([]);
  const [prayers, setPrayers] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [radio, setRadio] = useState([]);


  // ==============================
  // FETCH DATA WHEN PAGE LOADS
  // ==============================

  useEffect(() => {

    fetchDonations();
    fetchPrayers();
    fetchPrograms();
    fetchRadio();

  }, []);


  // ==============================
  // FETCH DONATIONS
  // ==============================

  const fetchDonations = async () => {

    try {

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/donations`
      );

      setDonations(response.data);

    } catch (error) {

      console.error(
        "Failed to fetch donations:",
        error
      );

    }

  };


  // ==============================
  // FETCH PRAYER REQUESTS
  // ==============================

  const fetchPrayers = async () => {

    try {

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/prayer-requests`
      );

      setPrayers(response.data);

    } catch (error) {

      console.error(
        "Failed to fetch prayer requests:",
        error
      );

    }

  };


  // ==============================
  // FETCH PROGRAMS
  // ==============================

  const fetchPrograms = async () => {

    try {

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/programs`
      );

      setPrograms(response.data);

    } catch (error) {

      console.error(
        "Failed to fetch programs:",
        error
      );

    }

  };


  // ==============================
  // FETCH RADIO RECORDINGS
  // ==============================

  const fetchRadio = async () => {

    try {

      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/radio`
      );

      setRadio(response.data);

    } catch (error) {

      console.error(
        "Failed to fetch radio recordings:",
        error
      );

    }

  };


  // ==============================
  // TODAY'S DATE
  // ==============================

  const today = new Date().toDateString();


  // ==============================
  // PAGE
  // ==============================

  return (

    <>

      {/* ==============================
          ADMIN NAVBAR
      =============================== */}

      <AdminNavbar />


      {/* ==============================
          DASHBOARD BACKGROUND
      =============================== */}

      <section
        className="admin-dashboard"
        style={{
          backgroundImage:
            "linear-gradient(rgba(77, 50, 1, 0.77),rgb(26, 25, 25)),url('/images/cross.avif')",

          backgroundSize: "cover",

          backgroundPosition: "center",

          minHeight: "100vh",

          paddingTop: "40px",

          paddingBottom: "60px",
        }}
      >


        <div className="container">


          {/* ==============================
              HERO
          =============================== */}

          <div className="admin-hero glass-card">


            <div>

              <span className="badge bg-warning text-dark mb-3">
                ADMIN PANEL
              </span>


              <h1 className="fw-bold">
                Rev. Dr. Isaiah Kinyanjui Ministries
              </h1>


              <p className="lead mb-0">

                Welcome back Administrator.
                Manage every ministry activity from one place.

              </p>

            </div>


            <div className="text-end">

              <FaChurch className="hero-icon" />

              <h6>
                {today}
              </h6>

            </div>


          </div>



          {/* ==============================
              STATISTICS
          =============================== */}

          <div className="row mt-5">


            {/* ==========================
                PRAYER REQUESTS
            =========================== */}

            <div className="col-md-6 col-lg mb-4">

              <div className="glass-card stats-card">

                <FaPrayingHands className="stats-icon" />


                <h2>

                  <CountUp
                    end={prayers.length}
                    duration={2}
                  />

                </h2>


                <p>
                  Prayer Requests
                </p>

              </div>

            </div>



            {/* ==========================
                DONATIONS
            =========================== */}

            <div className="col-md-6 col-lg mb-4">

              <div className="glass-card stats-card">

                <FaDonate className="stats-icon" />


                <h2>

                  <CountUp
                    end={donations.length}
                    duration={2}
                  />

                </h2>


                <p>
                  Donations
                </p>

              </div>

            </div>



            {/* ==========================
                PROGRAMS
            =========================== */}

            <div className="col-md-6 col-lg mb-4">

              <div className="glass-card stats-card">

                <FaCalendarAlt className="stats-icon" />


                <h2>

                  <CountUp
                    end={programs.length}
                    duration={2}
                  />

                </h2>


                <p>
                  Programs
                </p>

              </div>

            </div>



            {/* ==========================
                RADIO
            =========================== */}

            <div className="col-md-6 col-lg mb-4">

              <div className="glass-card stats-card">
                <FaBroadcastTower className="dashboard-icon" />


                <h2>

                  <CountUp
                    end={radio.length}
                    duration={2}
                  />

                </h2>


                <p>
                  Radio Recordings
                </p>

              </div>

            </div>



            {/* ==========================
                DEVOTIONS
            =========================== */}

            <div className="col-md-6 col-lg mb-4">

              <div className="glass-card stats-card">

                <FaBookOpen className="stats-icon" />


                <h2>
                  365
                </h2>


                <p>
                  Devotions
                </p>

              </div>

            </div>


          </div>



          {/* ==============================
              QUICK ACTIONS
          =============================== */}

          <h2 className="text-white text-center mb-4">

            Quick Ministry Actions

          </h2>


          <div className="row">


            {/* ==========================
                PRAYER REQUESTS
            =========================== */}

            <div className="col-md-6 col-lg-3 mb-4">

              <div className="glass-card dashboard-card">

                <FaPrayingHands className="dashboard-icon" />


                <h4>
                  Prayer Requests
                </h4>


                <p>
                  View and manage all submitted prayer requests.
                </p>


                <Link
                  to="/admin/prayers"
                  className="btn btn-warning btn-sm rounded-pill px-4"
                >

                  Open <FaArrowRight />

                </Link>

              </div>

            </div>



            {/* ==========================
                PROGRAMS
            =========================== */}

            <div className="col-md-6 col-lg-3 mb-4">

              <div className="glass-card dashboard-card">

                <FaCalendarAlt className="dashboard-icon" />


                <h4>
                  Programs
                </h4>


                <p>
                  Create, edit and remove ministry programs.
                </p>


                <Link
                  to="/admin/programs"
                  className="btn btn-warning btn-sm rounded-pill px-4"
                >

                  Open <FaArrowRight />

                </Link>

              </div>

            </div>



            {/* ==========================
                RADIO
            =========================== */}

            <div className="col-md-6 col-lg-3 mb-4">

              <div className="glass-card dashboard-card">

                <FaBroadcastTower className="dashboard-icon" />


                <h4>
                  Radio
                </h4>


                <p>
                  Add, manage and remove recorded radio programs.
                </p>


                <Link
                  to="/admin/radio"
                  className="btn btn-warning btn-sm rounded-pill px-4"
                >

                  Open <FaArrowRight />

                </Link>

              </div>

            </div>



            {/* ==========================
                DONATIONS
            =========================== */}

            <div className="col-md-6 col-lg-3 mb-4">

              <div className="glass-card dashboard-card">

                <FaDonate className="dashboard-icon" />


                <h4>
                  Donations
                </h4>


                <p>
                  Monitor and verify all ministry donations.
                </p>


                <Link
                  to="/admin/donation"
                  className="btn btn-warning btn-sm rounded-pill px-4"
                >

                  Open <FaArrowRight />

                </Link>

              </div>

            </div>



            {/* ==========================
                DEVOTIONS
            =========================== */}

            <div className="col-md-6 col-lg-3 mb-4">

              <div className="glass-card dashboard-card">

                <FaBookOpen className="dashboard-icon" />


                <h4>
                  Devotions
                </h4>


                <p>
                  Publish today's devotional and reflections.
                </p>


                <Link
                  to="/admin/devotions"
                  className="btn btn-warning btn-sm rounded-pill px-4"
                >

                  Open <FaArrowRight />

                </Link>

              </div>

            </div>


          </div>



          {/* ==============================
              BOTTOM SECTION
          =============================== */}

          <div className="row mt-5">


            {/* ==========================
                TODAY'S SCRIPTURE
            =========================== */}

            <div className="col-lg-6 mb-4">

              <div className="glass-card p-4 h-100">


                <span className="badge bg-warning text-dark mb-3">

                  TODAY'S SCRIPTURE

                </span>


                <h4 className="text-white">

                  Proverbs 16:3

                </h4>


                <p className="text-white fst-italic mt-3">

                  "Commit your work to the Lord,
                  and your plans will be established."

                </p>


              </div>

            </div>



            {/* ==========================
                RECENT ACTIVITY
            =========================== */}

            <div className="col-lg-6 mb-4">

              <div className="glass-card p-4 h-100">


                <div className="d-flex align-items-center mb-3">

                  <FaBell className="me-2 text-warning" />


                  <h4 className="text-white m-0">

                    Recent Activity

                  </h4>

                </div>


                <ul className="activity-list">

                  <li>
                    🙏 New prayer request received
                  </li>

                  <li>
                    ❤️ Donation verified
                  </li>

                  <li>
                    📅 Program updated
                  </li>

                  <li>
                    📻 Radio recording added
                  </li>

                  <li>
                    📖 Devotion published
                  </li>

                </ul>


              </div>

            </div>


          </div>


        </div>

      </section>

    </>

  );

};


export default AdminDashboard;