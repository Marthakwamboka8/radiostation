const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ==========================================
// RECORD BIBLE READING
// ==========================================

router.post("/reading", (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({
            message: "User ID is required."
        });
    }

    const today = new Date().toISOString().split("T")[0];

    // Check whether the user has already read today
    const checkSql = `
        SELECT id
        FROM bible_reading
        WHERE user_id = ?
        AND reading_date = ?
        LIMIT 1
    `;

    db.query(
        checkSql,
        [userId, today],
        (err, results) => {

            if (err) {
                console.error("Reading check error:", err);

                return res.status(500).json({
                    message: "Database error."
                });
            }

            // Already recorded today
            if (results.length > 0) {
                return res.json({
                    message: "Bible reading already recorded for today."
                });
            }

            // Record today's reading
            const insertSql = `
                INSERT INTO bible_reading
                (user_id, reading_date)
                VALUES (?, ?)
            `;

            db.query(
                insertSql,
                [userId, today],
                (err) => {

                    if (err) {
                        console.error(
                            "Reading insert error:",
                            err
                        );

                        return res.status(500).json({
                            message: "Failed to record Bible reading."
                        });
                    }

                    res.status(201).json({
                        message: "Bible reading recorded successfully!"
                    });
                }
            );
        }
    );
});

module.exports = router;