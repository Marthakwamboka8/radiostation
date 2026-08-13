const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const path = require("path");

// ==========================================
// MULTER CONFIGURATION
// ==========================================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/radio/");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + file.originalname.replace(/\s+/g, "-");

    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,

  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "audio/mpeg",
      "audio/mp3",
      "audio/wav",
      "audio/x-wav",
      "audio/ogg",
      "audio/mp4",
      "audio/x-m4a",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only audio files are allowed."));
    }
  },
});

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
      console.error("Error fetching radio programs:", err);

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
  const { id } = req.params;

  const sql = `
    SELECT *
    FROM radio_programs
    WHERE id = ?
  `;

  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Error fetching radio program:", err);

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
// ADD RADIO PROGRAM (UPLOAD AUDIO)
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

  const audio_url = `/uploads/radio/${req.file.filename}`;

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
        console.error("Error adding radio program:", err);

        return res.status(500).json({
          message: "Failed to add radio program.",
        });
      }

      res.status(201).json({
        message: "Radio program added successfully!",
        id: result.insertId,
      });
    }
  );
});

// ==========================================
// UPDATE RADIO PROGRAM
// ==========================================

router.put("/:id", (req, res) => {
  const { id } = req.params;

  const {
    title,
    presenter,
    description,
    audio_url,
    recorded_date,
    active,
  } = req.body;

  if (!title || !audio_url) {
    return res.status(400).json({
      message: "Title and audio URL are required.",
    });
  }

  const sql = `
    UPDATE radio_programs
    SET
      title = ?,
      presenter = ?,
      description = ?,
      audio_url = ?,
      recorded_date = ?,
      active = ?
    WHERE id = ?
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
      id,
    ],
    (err, result) => {
      if (err) {
        console.error("Error updating radio program:", err);

        return res.status(500).json({
          message: "Failed to update radio program.",
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Radio program not found.",
        });
      }

      res.json({
        message: "Radio program updated successfully!",
      });
    }
  );
});

// ==========================================
// DELETE RADIO PROGRAM
// ==========================================

router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = `
    DELETE FROM radio_programs
    WHERE id = ?
  `;

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting radio program:", err);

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