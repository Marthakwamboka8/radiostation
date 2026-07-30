const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ==============================
// Submit Donation
// ==============================

router.post("/", (req, res) => {

    const {
        donor_name,
        phone,
        amount,
        purpose,
        mpesa_code,
        message
    } = req.body;

    const sql = `
        INSERT INTO donations
        (
            donor_name,
            phone,
            amount,
            purpose,
            mpesa_code,
            message
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            donor_name,
            phone,
            amount,
            purpose,
            mpesa_code,
            message
        ],
        (err) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Failed to save donation."
                });
            }

            res.status(201).json({
                message: "Donation submitted successfully."
            });

        }
    );

});

// ==============================
// Get All Donations
// ==============================

router.get("/", (req, res) => {

    const sql = `
        SELECT *
        FROM donations
        ORDER BY donated_at DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Failed to fetch donations."
            });
        }

        res.json(results);

    });

});

// ==============================
// Verify Donation
// ==============================

router.put("/:id", (req, res) => {

    const { id } = req.params;

    db.query(

        "UPDATE donations SET status='Verified' WHERE id=?",

        [id],

        (err) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Failed to verify donation."
                });

            }

            res.json({
                message: "Donation verified successfully."
            });

        }

    );

});

// ==============================
// Delete Donation
// ==============================

router.delete("/:id", (req, res) => {

    const { id } = req.params;

    db.query(

        "DELETE FROM donations WHERE id=?",

        [id],

        (err) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Failed to delete donation."
                });

            }

            res.json({
                message: "Donation deleted successfully."
            });

        }

    );

});

module.exports = router;