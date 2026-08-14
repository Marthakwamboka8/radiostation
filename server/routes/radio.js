const express = require("express");
const router = express.Router();
const db = require("../config/db");

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// ==========================================
// CLOUDINARY STORAGE
// ==========================================

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "rev-isaiah-radio",
    resource_type: "video",
    allowed_formats: ["mp3", "wav", "ogg", "m4a", "mpeg"],
  },
});

const upload = multer({ storage });

// ==========================================
// GET ALL RADIO PROGRAMS
// ==========================================

router.get("/", (req, res) => {
  const sql = `
    SELECT *
    FROM radio_programs
    WHERE active = TRUE
    ORDER BY recorded_date DESC, created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Failed to fetch radio programs.",
      });
    }

    res.json(results);
  });
});

// ==========================================
// GET ONE RADIO PROGRAM
// ==========================================

router.get("/:id", (req, res) => {
  const sql = `
    SELECT *
    FROM radio_programs
    WHERE id = ?
  `;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Failed to fetch radio program.",
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: "Radio program not found.",
      });
    }

    res.json(results[0]);
  });
});

// ==========================================
// ADD RADIO PROGRAM
// ==========================================

router.post("/", upload.single("audio"), (req, res) => {
  const {
    title,
    presenter,
    description,
    recorded_date,
    active,
  } = req.body;

  if (!title || !req.file) {
    return res.status(400).json({
      message: "Title and audio recording are required.",
    });
  }

  // Cloudinary URL
  const audio_url = req.file.path;

  const sql = `
    INSERT INTO radio_programs
    (
      title,
      presenter,
      description,
      audio_url,
      recorded_date,
      active
    )
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      presenter || null,
      description || null,
      audio_url,
      recorded_date || null,
      active !== undefined ? active : true,
    ],
    (err, result) => {
      if (err) {
        console.error(err);

        return res.status(500).json({
          message: "Failed to add radio program.",
        });
      }

      res.status(201).json({
        message: "Radio program uploaded successfully!",
        id: result.insertId,
      });
    }
  );
});

// ==========================================
// DELETE RADIO PROGRAM
// ==========================================

router.delete("/:id", (req, res) => {
  const sql = `
    DELETE FROM radio_programs
    WHERE id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error(err);

      return res.status(500).json({
        message: "Failed to delete radio program.",
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Radio program not found.",
      });
    }

    res.json({
      message: "Radio program deleted successfully!",
    });
  });
});

module.exports = router;