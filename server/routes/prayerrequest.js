const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Submit prayer request
router.post("/", (req, res) => {

    const { name, email, category, request, privateRequest } = req.body;

    const sql = `
        INSERT INTO prayer_requests
        (name, email, category, prayer_request, is_private)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            email,
            category,
            request,
            privateRequest ? 1 : 0
        ],
        (err, result) => {

            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Failed to save prayer request."
                });
            }

            res.status(201).json({
                message: "Prayer request submitted successfully."
            });

        }
    );

});

// View all prayer requests
router.get("/", (req, res) => {

    const sql = `
        SELECT *
        FROM prayer_requests
        ORDER BY submitted_at DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to fetch prayer requests."
            });
        }

        res.json(results);

    });

});// Mark prayer request as prayed
router.put("/:id", (req, res) => {

    const { id } = req.params;

    const sql = `
        UPDATE prayer_requests
        SET status = 'Prayed'
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to update prayer request."
            });
        }

        res.json({
            message: "Prayer request marked as prayed."
        });

    });

});

// Delete prayer request
router.delete("/:id", (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM prayer_requests
        WHERE id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Failed to delete prayer request."
            });
        }

        res.json({
            message: "Prayer request deleted successfully."
        });

    });

});

module.exports = router;



module.exports = router;