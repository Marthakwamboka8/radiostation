import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [streak, setStreak] = useState(0);

  // =========================
  // LOAD USER, BOOKMARKS & STREAK
  // =========================

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    // If user is not logged in
    if (!savedUser) {
      navigate("/signin");
      return;
    }

    // Save user information
    setUser(savedUser);

    // =========================
    // LOAD BOOKMARKS
    // =========================

    const savedBookmarks =
      JSON.parse(localStorage.getItem("bookmarks")) || [];

    setBookmarks(savedBookmarks);

    // =========================
    // LOAD READING STREAK
    // =========================

    const fetchStreak = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/reading/streak/${savedUser.id}`
        );

        console.log(
          "Reading streak:",
          response.data.streak
        );

        setStreak(response.data.streak);

      } catch (error) {
        console.error(
          "Failed to fetch reading streak:",
          error
        );

        setStreak(0);
      }
    };

    fetchStreak();

  }, [navigate]);

  // =========================
  // REMOVE BOOKMARK
  // =========================

  const removeBookmark = (index) => {
    const updatedBookmarks = bookmarks.filter(
      (_, i) => i !== index
    );

    setBookmarks(updatedBookmarks);

    localStorage.setItem(
      "bookmarks",
      JSON.stringify(updatedBookmarks)
    );
  };

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);

    navigate("/signin");
  };

  // =========================
  // LOADING
  // =========================

  if (!user) {
    return (
      <div className="profile-loading text-center py-5">

        <div className="spinner-border text-warning"></div>

        <p className="mt-3">
          Loading your profile...
        </p>

      </div>
    );
  }

  // =========================
  // PROFILE PAGE
  // =========================

  return (
    <div className="profile-page">

      {/* =========================
          PROFILE HEADER
      ========================== */}

      <section className="profile-hero">

        <div className="profile-overlay">

          <div className="container">

            <div className="profile-header">

              <div className="profile-avatar">
                👤
              </div>

              <div className="profile-info">

                <p className="profile-label">
                  MY ACCOUNT
                </p>

                <h1>
                  Welcome, {user.username}
                </h1>

                <p className="profile-email">
                  {user.email}
                </p>

              </div>

              <button
                className="profile-logout"
                onClick={logout}
              >
                🚪 Logout
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* =========================
          PROFILE CONTENT
      ========================== */}

      <main className="container profile-content">


        {/* =========================
            STATISTICS
        ========================== */}

        <div className="row g-4 mb-5">


          {/* READING STREAK */}

          <div className="col-md-4">

            <div className="profile-stat">

              <div className="stat-icon">
                🔥
              </div>

              <div>

                <p>
                  Reading Streak
                </p>

                <h2>
                  {streak} {streak === 1 ? "day" : "days"}
                </h2>

                <small>
                  {streak > 0
                    ? "Keep going!"
                    : "Start reading today!"}
                </small>

              </div>

            </div>

          </div>


          {/* BOOKMARKS */}

          <div className="col-md-4">

            <div className="profile-stat">

              <div className="stat-icon">
                🔖
              </div>

              <div>

                <p>
                  Bookmarked Verses
                </p>

                <h2>
                  {bookmarks.length}
                </h2>

                <small>
                  Saved verses
                </small>

              </div>

            </div>

          </div>


          {/* BIBLE JOURNEY */}

          <div className="col-md-4">

            <div className="profile-stat">

              <div className="stat-icon">
                📖
              </div>

              <div>

                <p>
                  Bible Journey
                </p>

                <h2>
                  Growing
                </h2>

                <small>
                  Keep reading God's Word
                </small>

              </div>

            </div>

          </div>

        </div>


        {/* =========================
            MAIN PROFILE SECTIONS
        ========================== */}

        <div className="row g-4">


          {/* =========================
              LEFT SIDE
          ========================== */}

          <div className="col-lg-8">

            <div className="profile-section">


              {/* BOOKMARK HEADER */}

              <div className="section-heading">

                <div>

                  <span>
                    🔖
                  </span>

                  <div>

                    <h3>
                      My Bookmarks
                    </h3>

                    <p>
                      Verses you've saved for later
                    </p>

                  </div>

                </div>

                <span className="bookmark-count">
                  {bookmarks.length}
                </span>

              </div>


              {/* NO BOOKMARKS */}

              {bookmarks.length === 0 ? (

                <div className="empty-bookmarks">

                  <div className="empty-icon">
                    🔖
                  </div>

                  <h4>
                    No bookmarks yet
                  </h4>

                  <p>
                    Save meaningful Bible verses
                    and they'll appear here.
                  </p>

                  <Link
                    to="/bible"
                    className="profile-primary-btn"
                  >
                    📖 Open Bible
                  </Link>

                </div>

              ) : (

                /* BOOKMARK LIST */

                <div className="bookmark-list">

                  {bookmarks.map(
                    (bookmark, index) => (

                      <div
                        className="bookmark-item"
                        key={index}
                      >

                        <div className="bookmark-number">
                          {bookmark.verse}
                        </div>

                        <div className="bookmark-content">

                          <h5>
                            {bookmark.book}{" "}
                            {bookmark.chapter}:
                            {bookmark.verse}
                          </h5>

                          <p>
                            "{bookmark.text}"
                          </p>

                        </div>

                        <button
                          className="remove-bookmark"
                          onClick={() =>
                            removeBookmark(index)
                          }
                          title="Remove bookmark"
                        >
                          🗑️
                        </button>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>

          </div>


          {/* =========================
              RIGHT SIDE
          ========================== */}

          <div className="col-lg-4">


            {/* CONTINUE READING */}

            <div className="profile-section continue-reading">

              <div className="section-icon">
                📖
              </div>

              <h3>
                Continue Your Journey
              </h3>

              <p>
                Spend a few moments in God's
                Word today.
              </p>

              <Link
                to="/bible"
                className="profile-primary-btn w-100"
              >
                Continue Reading
              </Link>

            </div>


            {/* ACCOUNT INFORMATION */}

            <div className="profile-section">

              <div className="section-heading simple">

                <div>

                  <span>
                    👤
                  </span>

                  <div>

                    <h3>
                      Account
                    </h3>

                    <p>
                      Your account information
                    </p>

                  </div>

                </div>

              </div>


              <div className="account-details">


                {/* USERNAME */}

                <div>

                  <small>
                    Username
                  </small>

                  <strong>
                    {user.username}
                  </strong>

                </div>


                {/* EMAIL */}

                <div>

                  <small>
                    Email
                  </small>

                  <strong>
                    {user.email}
                  </strong>

                </div>


                {/* PHONE */}

                <div>

                  <small>
                    Phone
                  </small>

                  <strong>
                    {user.phone || "Not provided"}
                  </strong>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};

export default Profile;