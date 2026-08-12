const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ======================================
// RECORD BIBLE READING
// ======================================

router.post("/reading", (req, res) => {
    const { user_id } = req.body;

    if (!user_id) {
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
    `;

    db.query(
        checkSql,
        [user_id, today],
        (err, results) => {

            if (err) {
                console.error("Reading check error:", err);

                return res.status(500).json({
                    message: "Database error."
                });
            }

            // Already recorded today
            if (results.length > 0) {
                return calculateStreak(user_id, res);
            }

            // Record today's reading
            const insertSql = `
                INSERT INTO bible_reading
                (user_id, reading_date)
                VALUES (?, ?)
            `;

            db.query(
                insertSql,
                [user_id, today],
                (err) => {

                    if (err) {
                        console.error(
                            "Reading insert error:",
                            err
                        );

                        return res.status(500).json({
                            message: "Failed to record reading."
                        });
                    }

                    calculateStreak(user_id, res);
                }
            );
        }
    );
});


// ======================================
// CALCULATE READING STREAK
// ======================================

function calculateStreak(user_id, res) {

    const sql = `
        SELECT reading_date
        FROM bible_reading
        WHERE user_id = ?
        ORDER BY reading_date DESC
    `;

    db.query(
        sql,
        [user_id],
        (err, results) => {

            if (err) {
                console.error(
                    "Streak calculation error:",
                    err
                );

                return res.status(500).json({
                    message: "Could not calculate streak."
                });
            }

            if (results.length === 0) {
                return res.json({
                    streak: 0
                });
            }

            let streak = 1;

            for (let i = 0; i < results.length - 1; i++) {

                const currentDate =
                    new Date(results[i].reading_date);

                const previousDate =
                    new Date(results[i + 1].reading_date);

                const difference =
                    (currentDate - previousDate) /
                    (1000 * 60 * 60 * 24);

                if (difference === 1) {
                    streak++;
                } else {
                    break;
                }
            }

            res.json({
                message: "Bible reading recorded.",
                streak: streak
            });
        }
    );
}
// ======================================
// GET USER READING STREAK
// ======================================

router.get("/reading/streak/:user_id", (req, res) => {
    const { user_id } = req.params;

    const sql = `
        SELECT reading_date
        FROM bible_reading
        WHERE user_id = ?
        ORDER BY reading_date DESC
    `;

    db.query(sql, [user_id], (err, results) => {

        if (err) {
            console.error("Streak fetch error:", err);

            return res.status(500).json({
                message: "Could not fetch reading streak."
            });
        }

        if (results.length === 0) {
            return res.json({
                streak: 0
            });
        }

        let streak = 1;

        for (let i = 0; i < results.length - 1; i++) {

            const currentDate =
                new Date(results[i].reading_date);

            const previousDate =
                new Date(results[i + 1].reading_date);

            const difference =
                (currentDate - previousDate) /
                (1000 * 60 * 60 * 24);

            if (difference === 1) {
                streak++;
            } else {
                break;
            }
        }

        res.json({
            streak: streak
        });
    });
});

module.exports = router;