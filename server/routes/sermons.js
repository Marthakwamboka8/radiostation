const express = require("express");
const router = express.Router();
const db = require("../config/db");
const requireAdmin = require("../middleware/requireAdmin");

// ==========================================
// GET ALL SERMONS (public)
// ==========================================
router.get("/", (req, res) => {
  const sql = `
    SELECT *
    FROM sermons
    ORDER BY sermon_date DESC, created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Failed to fetch sermons." });
    }

    res.json(results);
  });
});

// ==========================================
// GET SINGLE SERMON (public)
// ==========================================
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM sermons WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to fetch sermon." });
      }

      if (results.length === 0) {
        return res.status(404).json({ message: "Sermon not found." });
      }

      res.json(results[0]);
    }
  );
});

// ==========================================
// ADD SERMON (admin only)
// ==========================================
router.post("/", requireAdmin, (req, res) => {
  const { title, preacher, scripture, summary, sermon_date } = req.body;

  if (!title || !scripture || !summary) {
    return res.status(400).json({
      message: "Title, scripture and summary are required.",
    });
  }

  const sql = `
    INSERT INTO sermons
    (title, preacher, scripture, summary, sermon_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      preacher || "Rev. Isaiah Kinyanjui",
      scripture,
      summary,
      sermon_date || null,
    ],
    (err, result) => {
      if (err) {
        console.error("SERMON MYSQL ERROR:", err);
        return res.status(500).json({
          message: "Failed to publish sermon.",
        });
      }

      res.status(201).json({
        message: "Sermon published successfully!",
        id: result.insertId,
      });
    }
  );
});

// ==========================================
// DELETE SERMON (admin only)
// ==========================================
router.delete("/:id", requireAdmin, (req, res) => {
  db.query(
    "DELETE FROM sermons WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Failed to delete sermon.",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Sermon not found.",
        });
      }

      res.json({
        message: "Sermon deleted successfully!",
      });
    }
  );
});

module.exports = router;
