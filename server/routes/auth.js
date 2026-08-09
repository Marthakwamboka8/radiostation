const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const db = require("../config/db");

// ==============================
// USER SIGNUP
// ==============================

router.post("/signup", async (req, res) => {
    const {
        username,
        email,
        phone,
        password
    } = req.body;

    // Check required fields
    if (!username || !email || !phone || !password) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }

    try {

        // Check if username or email already exists
        const checkSql = `
            SELECT id
            FROM users
            WHERE username = ? OR email = ?
        `;

        db.query(
            checkSql,
            [username, email],
            async (err, results) => {

                if (err) {
                    console.error("Database check error:", err);

                    return res.status(500).json({
                        message: "Database error."
                    });
                }

                if (results.length > 0) {
                    return res.status(409).json({
                        message: "Username or email already exists."
                    });
                }

                // Hash password
                const hashedPassword = await bcrypt.hash(password, 10);

                // Insert user
                const insertSql = `
                    INSERT INTO users
                    (username, email, phone, password)
                    VALUES (?, ?, ?, ?)
                `;

                db.query(
                    insertSql,
                    [
                        username,
                        email,
                        phone,
                        hashedPassword
                    ],
                    (err) => {

                        if (err) {
                            console.error("Signup database error:", err);

                            return res.status(500).json({
                                message: "Failed to create account."
                            });
                        }

                        res.status(201).json({
                            message: "Account created successfully!"
                        });

                    }
                );
            }
        );

    } catch (error) {

        console.error("Signup error:", error);

        res.status(500).json({
            message: "Server error."
        });
    }
});

module.exports = router;