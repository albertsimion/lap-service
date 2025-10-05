const express = require("express");
const router = express.Router();
const db = require("../db");

// Save contact form data
router.post("/", (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "All fields are required" });
  }

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.error("❌ Error inserting contact:", err);
      return res.status(500).json({ success: false, error: "Database error" });
    }
    res.json({ success: true, message: "Contact saved successfully!" });
  });
});

// Fetch all contact submissions
router.get("/", (req, res) => {
  const sql = "SELECT * FROM contacts ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching contacts:", err);
      return res.status(500).json({ success: false, error: "Database error" });
    }
    res.json(results);
  });
});

module.exports = router;
