const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");

const sermonRoutes = require("./routes/sermons");
const donationRoutes = require("./routes/donation");
const prayerRoutes = require("./routes/prayerrequest");
const programRoutes = require("./routes/program");
const authRoutes = require("./routes/auth");
const readingRoutes = require("./routes/reading");
const radioRoutes = require("./routes/radio");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", authRoutes);
app.use("/api", readingRoutes);
app.use("/api/radio", radioRoutes);
app.use("/api/sermons", sermonRoutes);
app.use("/api/prayer-requests", prayerRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/programs", programRoutes);

app.get("/", (req, res) => {
  res.send("Rev. Isaiah Kinyanjui Radio API is running...");
});

app.use((err, req, res, next) => {
  console.error("SERVER ERROR:", err);
  res.status(500).json({ message: "Something went wrong on the server." });
});

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
}

module.exports = app;