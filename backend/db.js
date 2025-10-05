const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // ⚡ change if needed
  password: "root",       // ⚡ set your MySQL password
  database: "lap_service"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

module.exports = db;
