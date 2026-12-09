
import React from "react";
import { useNavigate } from "react-router-dom";
import DailyVerses from "../data/dailyVerses";
import {
  FaPlay,
  FaBible,
  FaPray,
  FaBroadcastTower,
  FaCalendarAlt,
  FaHeart,
  FaMicrophone,
} from "react-icons/fa";
import "./Hero.css";

const Hero = () => {
  const navigate = useNavigate();

  const today = new Date();

  const dayOfYear = Math.floor(
    (today - new Date(today.getFullYear(), 0, 0)) /
      (1000 * 60 * 60 * 24)
  );

  const todaysVerse =
    DailyVerses[dayOfYear % DailyVerses.length];

  const quickLinks = [
    {
      title: "Radio",
      icon: <FaBroadcastTower />,
      path: "/radio",
    },
    {
      title: "Bible",
      icon: <FaBible />,
      path: "/bible",
    },
    {
      title: "Sermons",
      icon: <FaMicrophone />,
      path: "/sermon",
    },
    {
      title: "Programs",
      icon: <FaCalendarAlt />,
      path: "/Programs",
    },
    {
      title: "Prayer Request",
      icon: <FaPray />,
      path: "/Prayerrequest",
    },
    {
      title: "Donate",
      icon: <FaHeart />,
      path: "/donate",
    },
  ];

  return (
    <main className="hero-section">

      {/* HERO INTRODUCTION */}
      <section className="hero-intro">
        <div className="hero-content">

          <p className="hero-eyebrow">
            REV. ISAIAH KINYANJUI MINISTRIES
          </p>

          <h1>
            Sharing God's Word,
            <span> Inspiring Lives.</span>
          </h1>

          <p className="hero-description">
            Listen to recorded radio teachings, grow through
            God's Word, worship and find encouragement through prayer.
          </p>

          <div className="hero-actions">
            <button
              className="hero-btn hero-btn-primary"
              onClick={() => navigate("/radio")}
            >
              <FaPlay />
              Listen to Radio
            </button>

            <button
              className="hero-btn hero-btn-outline"
              onClick={() => navigate("/bible")}
            >
              <FaBible />
              Read the Bible
            </button>

            <button
              className="hero-btn hero-btn-light"
              onClick={() => navigate("/Prayerrequest")}
            >
              <FaPray />
              Prayer Request
            </button>
          </div>

        </div>
      </section>

      {/* DAILY DEVOTIONAL */}
      {todaysVerse && (
        <section className="devotional-section">

          <div className="devotional-card">

            <div className="devotional-heading">
              <p className="section-eyebrow">
                DAILY DEVOTIONAL
              </p>

              <h2>{todaysVerse.reference}</h2>

              <p className="devotional-verse">
                "{todaysVerse.verse}"
              </p>
            </div>

            <div className="devotional-details">

              <div className="devotional-detail">
                <h3>Today's Reflection</h3>
                <p>{todaysVerse.reflection}</p>
              </div>

              <div className="devotional-detail">
                <h3>Today's Challenge</h3>
                <p>{todaysVerse.challenge}</p>
              </div>

            </div>

            <div className="live-service">
              <div>
                <h3>Next Live Service</h3>
                <p>Sunday Worship</p>
                <span>Every Sunday at 9:00 AM</span>
              </div>
            </div>

          </div>

        </section>
      )}

      {/* QUICK NAVIGATION */}
      <section className="quick-links-section">

        <div className="quick-links-grid">
          {quickLinks.map((item) => (
            <button
              key={item.title}
              className={`quick-link ${
                item.title === "Donate" ? "donate-link" : ""
              }`}
              onClick={() => navigate(item.path)}
            >
              <span className="quick-link-icon">
                {item.icon}
              </span>

              <span>{item.title}</span>
            </button>
          ))}
        </div>

      </section>

    </main>
  );
};

export default Hero;
