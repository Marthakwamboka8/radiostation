const express = require("express");
const router = express.Router();
const db = require("../config/db");
const requireAdmin = require("../middleware/requireAdmin");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder: "rev-isaiah-radio",
    resource_type: "video",
    format: file.originalname.split(".").pop(),
    public_id: `${Date.now()}-${file.originalname.replace(/\s+/g, "-")}`,
  }),
});

const upload = multer({ storage });

// ==========================================
// GET ALL RADIO PROGRAMS (public)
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
// GET ONE RADIO PROGRAM (public)
// ==========================================

router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM radio_programs WHERE id = ?",
    [req.params.id],
    (err, results) => {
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
    }
  );
});

// ==========================================
// ADD RADIO PROGRAM (admin only)
// The admin check runs BEFORE the Cloudinary upload
// ==========================================

router.post("/", requireAdmin, (req, res) => {
  upload.single("audio")(req, res, (uploadError) => {
    if (uploadError) {
      console.error("CLOUDINARY ERROR:", uploadError);

      return res.status(500).json({
        message: "Upload failed. Please try again.",
      });
    }

    const { title, presenter, description, recorded_date, active } = req.body;

    if (!title || !req.file) {
      return res.status(400).json({
        message: "Title and audio recording are required.",
      });
    }

    const audio_url = req.file.path;

    const sql = `
      INSERT INTO radio_programs
      (title, presenter, description, audio_url, recorded_date, active)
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
      (err) => {
        if (err) {
          console.error("MYSQL ERROR:", err);

          return res.status(500).json({
            message: "Failed to save radio program.",
          });
        }

        res.status(201).json({
          message: "Radio uploaded successfully!",
        });
      }
    );
  });
});

// ==========================================
// DELETE RADIO PROGRAM (admin only)
// ==========================================

router.delete("/:id", requireAdmin, (req, res) => {
  db.query(
    "DELETE FROM radio_programs WHERE id = ?",
    [req.params.id],
    (err, result) => {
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
    }
  );
});

module.exports = router;
