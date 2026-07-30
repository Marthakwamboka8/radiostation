const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "mysql-marthahiggs.alwaysdata.net",
  user: "marthahiggs",
  password: "modcom2026",
  database: "marthahiggs_isaiahradio",
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }

  console.log("✅ Connected to MySQL Database");
});

module.exports = db;