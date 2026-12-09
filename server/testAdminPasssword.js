
require("dotenv").config();
const bcrypt = require("bcrypt");
const db = require("./config/db");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Isaiah's admin password: ", async (password) => {
    db.query(
        "SELECT pass FROM admins WHERE username = ? LIMIT 1",
        ["isaiah"],
        async (err, results) => {
            if (err) {
                console.error("Database error:", err.message);
                rl.close();
                db.end();
                return;
            }

            if (results.length === 0) {
                console.log("Admin account not found.");
                rl.close();
                db.end();
                return;
            }

            try {
                const matches = await bcrypt.compare(
                    password,
                    results[0].pass
                );

                console.log(
                    matches
                        ? "PASSWORD MATCHES"
                        : "PASSWORD DOES NOT MATCH"
                );
            } catch (error) {
                console.error("Password test failed:", error.message);
            }

            rl.close();
            db.end();
        }
    );
});
