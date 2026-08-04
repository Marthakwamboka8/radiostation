import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPray,
} from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="bg-dark text-light pt-5 pb-3">
      <div className="container">
        <div className="row">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h3 className="text-warning mb-3">
              Rev. Isaiah Kinyanjui Ministries
            </h3>

            <p>
              We are committed to spreading the Gospel of Jesus Christ through
              live radio broadcasts, biblical teaching, worship, prayer, and
              community outreach. Join us as we grow together in faith and
              experience God's transforming love.
            </p>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h3 className="text-warning mb-3">
              Contact Us
            </h3>

            <p>
              <FaPhoneAlt className="me-2 text-warning" />
              +254 725 568 180
            </p>

            <p>
              <FaEnvelope className="me-2 text-warning" />
              info@revisaiahministries.org
            </p>

            <p>
              <FaMapMarkerAlt className="me-2 text-warning" />
              Nairobi, Kenya
            </p>
            <button
                      className="btn btn-warning w-50 p-4 shadow rounded-4"
                      onClick={() => navigate("/Prayerrequest")}
                    >
                      <FaPray size={20} />
                      <h6 className="mt-3">send your prayer request</h6>
                    </button>

          </div>

          {/* Stay Connected */}
          <div className="col-md-4 mb-4">
            <h3 className="text-warning mb-3">
              Stay Connected
            </h3>

            <p>
              Follow us on social media for live broadcasts, daily devotionals,
              ministry updates, and upcoming events.
            </p>

            <div className="d-flex gap-3 mt-3">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle"
              >
                <FaInstagram />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light rounded-circle"
              >
                <FaYoutube />
              </a>

            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-1">
            © {new Date().getFullYear()} Rev. Dr. Isaiah Kinyanjui Ministries.
            All Rights Reserved.
          </p>

          <small className="text-secondary">
            "Go into all the world and preach the gospel to all creation."
            — Mark 16:15
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;