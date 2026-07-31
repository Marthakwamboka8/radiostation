const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcrypt");

// Admin Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM admins WHERE username = ?",
    [username],
    async (err, results) => {
        if (err) {
  console.error("DATABASE ERROR:", err);

  return res.status(500).json({
    message: err.message,
  });
}
     
        

      if (results.length === 0) {
        return res.status(401).json({
          message: "Invalid username or password",
        });
      }

      const admin = results[0];
      console.log(results);``

      const validPassword = await bcrypt.compare(
        password,
        admin.pass
      );

      if (!validPassword) {
        return res.status(401).json({
          message: "Invalid username or password",
        });
      }

      res.json({
        success: true,
        admin: {
          id: admin.id,
          username: admin.username,
        },
      });
    }
  );
});

module.exports = router;