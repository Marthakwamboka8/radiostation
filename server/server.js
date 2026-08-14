require("dotenv").config();

const express = require("express");
const cors = require("cors");
const sermonRoutes = require("./routes/sermons");

const donationRoutes = require("./routes/donation");
const prayerRoutes = require("./routes/prayerrequest");
const adminRoutes = require("./routes/admin");
const programRoutes = require("./routes/program");
const authRoutes = require("./routes/auth");
const readingRoutes = require("./routes/reading");
const radioRoutes = require("./routes/radio");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/admin", adminRoutes);
app.use("/api", authRoutes);
app.use("/api", readingRoutes);
app.use("/api/radio", radioRoutes);
app.use("/api/sermons", sermonRoutes);

app.use("/api/prayer-requests", prayerRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/programs", programRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Rev. Isaiah Kinyanjui Radio API is running...");
});

const PORT = process.env.PORT || 5000;
app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);

  res.status(500).json({
    message: err.message,
    stack: err.stack,
  });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
}); 