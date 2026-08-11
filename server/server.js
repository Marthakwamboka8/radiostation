require("dotenv").config();
const express = require("express");
const cors = require("cors");
const donationRoutes = require("./routes/donation");
const prayerRoutes = require("./routes/prayerrequest");
const adminRoutes =require("./routes/admin");
const programRoutes = require("./routes/program");
const authRoutes = require("./routes/auth");
const readingRoutes = require("./routes/reading");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/admin", adminRoutes);
app.use("/api", authRoutes);

// Prayer request routes
app.use("/api/prayer-requests", prayerRoutes);
// donation route 
app.use("/api/donations", donationRoutes);

// Program routes
app.use("/api/programs", programRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Rev. Isaiah Kinyanjui Radio API is running...");
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});