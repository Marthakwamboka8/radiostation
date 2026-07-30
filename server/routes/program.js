const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* ===========================
   ADD A NEW PROGRAM
=========================== */
router.get("/public", (req, res) => {

    const sql = `
        SELECT *
        FROM programs
        WHERE active = 1
        ORDER BY FIELD(day,
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday'
        ), start_time
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

router.post("/", (req, res) => {

    const {
        title,
        day,
        start_time,
        end_time,
        description,
        location,
        featured,
        active
    } = req.body;

    const sql = `
        INSERT INTO programs
        (title, day, start_time, end_time, description, location, featured, active)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            day,
            start_time,
            end_time,
            description,
            location,
            featured ? 1 : 0,
            active ? 1 : 0
        ],
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    message: "Failed to add program."
                });
            }

            res.status(201).json({
                message: "Program added successfully."
            });

        }
    );

});


/* ===========================
   GET ALL PROGRAMS
=========================== */

router.get("/", (req, res) => {

    const sql = `
        SELECT *
        FROM programs
        ORDER BY FIELD(day,
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'),
        start_time
    `;

    db.query(sql, (err, results) => {

        if (err) {

            console.error(err);

            return res.status(500).json({
                message: "Failed to fetch programs."
            });

        }

        res.json(results);

    });

});


/* ===========================
   UPDATE PROGRAM
=========================== */

router.put("/:id", (req, res) => {

    const { id } = req.params;

    const {
        title,
        day,
        start_time,
        end_time,
        description,
        location,
        featured,
        active
    } = req.body;

    const sql = `
        UPDATE programs
        SET
            title=?,
            day=?,
            start_time=?,
            end_time=?,
            description=?,
            location=?,
            featured=?,
            active=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            title,
            day,
            start_time,
            end_time,
            description,
            location,
            featured ? 1 : 0,
            active ? 1 : 0,
            id
        ],
        (err, result) => {

            if (err) {

                console.error(err);

                return res.status(500).json({
                    message: "Failed to update program."
                });

            }

            res.json({
                message: "Program updated successfully."
            });

        }
    );

});


/* ===========================
   DELETE PROGRAM
=========================== */

router.delete("/:id", (req, res) => {

    const { id } = req.params;

    db.query(
        "DELETE FROM programs WHERE id=?",
        [id],
        (err, result) => {

            if (err) {

                console.error(err);

                return res.status(500).json({
                    message: "Failed to delete program."
                });

            }

            res.json({
                message: "Program deleted successfully."
            });

        }
    );

});

module.exports = router;