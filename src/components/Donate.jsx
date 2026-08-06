import React, { useState } from "react";
import axios from "axios";
import { FaHeart, FaBroadcastTower, FaPrayingHands, FaGlobeAfrica, FaMobileAlt } from "react-icons/fa";

const Donation = () => {

    const [formData, setFormData] = useState({
        donor_name: "",
        phone: "",
        amount: "",
        purpose: "",
        mpesa_code: "",
        message: "",
        confirmed: false
    });

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.confirmed) {
            alert("Please complete your M-Pesa payment before submitting the form.");
            return;
        }

        try {
            await axios.post(
  `${process.env.REACT_APP_API_URL}/api/donations`,
  formData
);

  

            alert("❤️ Thank you for supporting Rev. Isaiah Kinyanjui Ministries. May God richly bless you!");

            setFormData({
                donor_name: "",
                phone: "",
                amount: "",
                purpose: "",
                mpesa_code: "",
                message: "",
                confirmed: false
            });

        } 
       catch (error) {
    console.error("Donation Error:", error);

    if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
    }

    alert("Failed to submit donation.");
}

    };

    return (

        <section
            className="donation-page"
            style={{
                backgroundImage:
                "linear-gradient(rgba(216, 206, 206, 0.72), rgb(255, 255, 255)), url('/images/help.avif')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed"
            }}
        >

            <div className="donation-overlay">

                {/* Hero */}

                <div className="donation-hero">

                    <h5 className="station-name">
                        📻 Rev. Isaiah Kinyanjui Ministries
                    </h5>

                    <h1>
                        Support the Work of God
                    </h1>

                    <p className="hero-text">

                        Your generosity enables us to spread the Gospel,
                        strengthen families through prayer,
                        support outreach programmes,
                        and keep the ministry reaching lives every day.

                    </p>

                    <div className="verse-card">

                        <h4>2 Corinthians 9:7</h4>

                        <p>

                            "Each one must give as he has decided in his heart,
                            not reluctantly or under compulsion,
                            for God loves a cheerful giver."

                        </p>

                    </div>

                </div>

                {/* Impact */}

                <div className="impact-grid">

                    <div className="impact-card">
                        <FaHeart size={35} />
                        <h4>Support Ministry</h4>
                        <p>Help us spread God's Word to more people.</p>
                    </div>

                    <div className="impact-card">
                        <FaBroadcastTower size={35} />
                        <h4>Radio Ministry</h4>
                        <p>Keep the Gospel on air every day.</p>
                    </div>

                    <div className="impact-card">
                        <FaPrayingHands size={35} />
                        <h4>Prayer Ministry</h4>
                        <p>Stand with believers through prayer.</p>
                    </div>

                    <div className="impact-card">
                        <FaGlobeAfrica size={35} />
                        <h4>Community Outreach</h4>
                        <p>Reach families with God's love.</p>
                    </div>

                </div>

                {/* Payment Card */}

                <div className="payment-card">

                    <FaMobileAlt size={45} />

                    <h3>Donate via M-Pesa</h3>

                    <h5>Safaricom Number</h5>

                    <h2>0725 568 180</h2>

                    <p>

                        Send your donation using the number above,
                        then complete the form below.

                    </p>

                </div>

                {/* Donation Form */}

              <form
    onSubmit={handleSubmit}
    className="donation-form"
>

    <div className="donation-header">

        <h2>❤️ Support the Ministry</h2>

        <p>
            Your generosity helps us spread the Gospel,
            support community outreach and expand the ministry.
        </p>

    </div>

    <div className="payment-info">

        <h4>📱 M-Pesa Payment Details</h4>

        <p>
            <strong>Send your donation to:</strong>
        </p>

        <h3>0725 568 180</h3>

        <small>
            Complete your M-Pesa transaction first, then fill in the form below.
        </small>

    </div>

    <div className="form-group">

        <label>Full Name (Optional)</label>

        <input
            type="text"
            name="donor_name"
            placeholder="Enter your full name"
            value={formData.donor_name}
            onChange={handleChange}
        />

    </div>

    <div className="form-group">

        <label>Phone Number *</label>

        <input
            type="text"
            name="phone"
            placeholder="07XXXXXXXX"
            required
            value={formData.phone}
            onChange={handleChange}
        />

    </div>

    <div className="form-group">

        <label>Donation Amount (KES) *</label>

        <input
            type="number"
            name="amount"
            placeholder="1000"
            required
            value={formData.amount}
            onChange={handleChange}
        />

    </div>

    <div className="form-group">

        <label>Purpose of Giving *</label>

        <select
            name="purpose"
            value={formData.purpose}
            onChange={handleChange}
            required
        >
            <option value="">Select Purpose</option>
            <option>Tithe</option>
            <option>Offering</option>
            <option>Partnership</option>
            <option>Thanksgiving</option>
            <option>Building Fund</option>
            <option>Radio Ministry</option>
            <option>Community Outreach</option>
            <option>Other</option>
        </select>

    </div>

    <div className="form-group">

        <label>M-Pesa Transaction Code *</label>

        <input
            type="text"
            name="mpesa_code"
            placeholder="e.g. QJD7P8K4L2"
            required
            value={formData.mpesa_code}
            onChange={handleChange}
        />

    </div>

    <div className="form-group">

        <label>Prayer / Thanksgiving Message</label>

        <textarea
            rows="5"
            name="message"
            placeholder="Share your prayer request, testimony or thanksgiving..."
            value={formData.message}
            onChange={handleChange}
        ></textarea>

    </div>

    <div className="confirm-payment">

        <input
            type="checkbox"
            name="confirmed"
            checked={formData.confirmed}
            onChange={handleChange}
            required
        />

        <span>
            I confirm that I have already completed my M-Pesa payment.
        </span>

    </div>

    <div className="security-note">

        🔒 Your donation information is kept confidential and used only for ministry records.

    </div>

    <button
        type="submit"
        className="donate-btn"
    >
        ❤️ Submit Donation
    </button>

</form>

                {/* Footer */}

                <div className="thank-you-card">

                    <h2>🙏 Thank You</h2>

                    <p>

                        Thank you for partnering with
                        <strong> Rev. Isaiah Kinyanjui Ministries.</strong>

                    </p>

                    <p>

                        Every gift, whether great or small,
                        helps advance God's Kingdom.

                    </p>

                    <h4>

                        May the Lord bless you abundantly.

                    </h4>

                </div>

            </div>

        </section>

    );

};

export default Donation;