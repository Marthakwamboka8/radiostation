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

    if (!username || !email || !phone || !password) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }

    try {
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

                const hashedPassword =
                    await bcrypt.hash(password, 10);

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
                            console.error(
                                "Signup database error:",
                                err
                            );

                            return res.status(500).json({
                                message: "Failed to create account."
                            });
                        }

                        res.status(201).json({
                            message:
                                "Account created successfully!"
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


// ==============================
// USER LOGIN
// ==============================

router.post("/auth/login", (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required."
        });
    }

    const sql = `
        SELECT *
        FROM users
        WHERE username = ?
        LIMIT 1
    `;

    db.query(sql, [username], async (err, results) => {

        if (err) {
            console.error("Login database error:", err);

            return res.status(500).json({
                message: "Database error."
            });
        }

        // User does not exist
        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        const user = results[0];

        try {

            // Compare entered password
            // with the hashed password in MySQL
            const passwordMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    message: "Invalid username or password."
                });
            }

            // Remove password before sending user
            delete user.password;

            res.json({
                message: "Login successful!",
                user: user
            });

        } catch (error) {

            console.error("Password comparison error:", error);

            res.status(500).json({
                message: "Login failed."
            });
        }
    });
});


module.exports = router;