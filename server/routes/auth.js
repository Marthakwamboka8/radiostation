
const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();
const db = require("../config/db");
const { safeEqual, signAdminToken } = require("../utils/adminToken");

// ======================================
// USER SIGNUP
// ======================================

router.post("/signup", async (req, res) => {
    const { username, email, phone, password } = req.body;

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

        db.query(checkSql, [username, email], async (err, results) => {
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

            try {
                const hashedPassword = await bcrypt.hash(password, 10);

                const insertSql = `
                    INSERT INTO users
                    (username, email, phone, password)
                    VALUES (?, ?, ?, ?)
                `;

                db.query(
                    insertSql,
                    [username, email, phone, hashedPassword],
                    (insertErr) => {
                        if (insertErr) {
                            console.error("Signup database error:", insertErr);
                            return res.status(500).json({
                                message: "Failed to create account."
                            });
                        }

                        return res.status(201).json({
                            message: "Account created successfully!"
                        });
                    }
                );
            } catch (error) {
                console.error("Password hashing error:", error);
                return res.status(500).json({
                    message: "Failed to create account."
                });
            }
        });

    } catch (error) {
        console.error("Signup error:", error);
        return res.status(500).json({
            message: "Server error."
        });
    }
});


// ======================================
// SHARED USER AND ADMIN LOGIN
// Admin = any existing username + the secret admin password
// ======================================

router.post("/auth/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required."
        });
    }

    const userSql = `
        SELECT *
        FROM users
        WHERE username = ?
        LIMIT 1
    `;

    db.query(userSql, [username], async (err, results) => {
        if (err) {
            console.error("Login database error:", err);
            return res.status(500).json({
                message: "Login failed. Please try again."
            });
        }

        // Username must exist in the users table
        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        const user = results[0];

        try {
            // ADMIN LOGIN: password matches the secret from the env var
            const adminSecret = process.env.ADMIN_SECRET_PASSWORD;

            if (adminSecret && safeEqual(password, adminSecret)) {
                return res.json({
                    message: "Admin login successful!",
                    role: "admin",
                    admin: {
                        id: user.id,
                        username: user.username
                    },
                    token: signAdminToken({
                        id: user.id,
                        username: user.username
                    })
                });
            }

            // NORMAL USER LOGIN
            const passwordMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    message: "Invalid username or password."
                });
            }

            // Never send the password to the frontend
            delete user.password;

            return res.json({
                message: "Login successful!",
                role: "user",
                user: user
            });

        } catch (error) {
            console.error("Login error:", error);
            return res.status(500).json({
                message: "Login failed. Please try again."
            });
        }
    });
});

module.exports = router;
