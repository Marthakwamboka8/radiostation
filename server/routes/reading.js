const express = require("express");
const router = express.Router();
const db = require("../config/db");

// =====================================
// RECORD BIBLE READING
// =====================================

router.post("/", (req, res) => {
    const { user_id } = req.body;

    if (!user_id) {
        return res.status(400).json({
            message: "User ID is required."
        });
    }

    // Get today's date from MySQL
    const todaySql = `
        SELECT CURDATE() AS today
    `;

    db.query(todaySql, (err, todayResult) => {

        if (err) {
            console.error("Date error:", err);

            return res.status(500).json({
                message: "Failed to get today's date."
            });
        }

        const today = todayResult[0].today;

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
                    console.error(
                        "Reading check error:",
                        err
                    );

                    return res.status(500).json({
                        message:
                            "Failed to check reading."
                    });
                }

                // Already read today
                if (results.length > 0) {

                    return calculateStreak(
                        user_id,
                        res
                    );
                }

                // First reading today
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
                                message:
                                    "Failed to save reading."
                            });
                        }

                        calculateStreak(
                            user_id,
                            res
                        );
                    }
                );
            }
        );
    });
});


// =====================================
// CALCULATE STREAK
// =====================================

function calculateStreak(userId, res) {

    const sql = `
        SELECT reading_date
        FROM bible_reading
        WHERE user_id = ?
        ORDER BY reading_date DESC
    `;

    db.query(
        sql,
        [userId],
        (err, results) => {

            if (err) {
                console.error(
                    "Streak calculation error:",
                    err
                );

                return res.status(500).json({
                    message:
                        "Failed to calculate streak."
                });
            }

            if (results.length === 0) {

                return res.json({
                    streak: 0
                });
            }

            let streak = 1;

            for (
                let i = 1;
                i < results.length;
                i++
            ) {

                const previousDate =
                    new Date(
                        results[i - 1].reading_date
                    );

                const currentDate =
                    new Date(
                        results[i].reading_date
                    );

                const difference =
                    (previousDate - currentDate) /
                    (1000 * 60 * 60 * 24);

                if (difference === 1) {
                    streak++;
                } else {
                    break;
                }
            }

            res.json({
                message:
                    "Bible reading recorded.",
                streak: streak
            });
        }
    );
}


// =====================================
// GET USER STREAK
// =====================================

router.get("/:userId", (req, res) => {

    const { userId } = req.params;

    calculateStreak(userId, res);

});


module.exports = router;