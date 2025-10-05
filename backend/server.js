const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const db = require("./db"); // ✅ MySQL connection

const app = express();
const PORT = 5000;

// ✅ Public folder path
const publicPath = path.join(__dirname, "../public");

// ✅ Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Serve static files
app.use(express.static(publicPath));

// ✅ Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(publicPath, "index.html"));
});

// ✅ API Routes
const contactRoutes = require("./routes/contact");
app.use("/api/contact", contactRoutes);

// ----------------------------------------------------
// ✅ Booking API
// ----------------------------------------------------
app.post("/submit-booking", async (req, res) => {
    console.log("📩 Booking request received:", req.body);

    const { 
        name, 
        email, 
        phone, 
        brand, 
        service, 
        datetime, 
        description 
    } = req.body;

    // 1. Server-Side Validation
    if (!name || !email || !phone || !brand || !service || !datetime) {
        return res.status(400).json({ 
            success: false, 
            message: "All primary fields are required for booking." 
        });
    }

    // 2. Insert into MySQL
    const sql = `
        INSERT INTO bookings (name, email, phone, laptop_brand, service_type, appointment_time, description)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [name, email, phone, brand, service, datetime, description];

    try {
        await db.query(sql, values);
        
        console.log(`✅ New booking for ${name} scheduled at ${datetime}`);
        
        return res.status(201).json({ 
            success: true, 
            message: "Booking successfully confirmed." 
        });

    } catch (error) {
        console.error("❌ Database error during booking submission:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Failed to schedule booking due to a server error. Please try again later." 
        });
    }
});

// ----------------------------------------------------
// ✅ Catch-All Routes for HTML Pages
// ----------------------------------------------------
app.get('/:page', (req, res, next) => {
    const pageName = req.params.page;
    const fileName = `${pageName}.html`;
    const filePath = path.join(publicPath, fileName);

    if (pageName.includes('..') || pageName.includes('/') || pageName.includes('\\')) {
        return next(); // security check
    }

    res.sendFile(filePath, (err) => {
        if (err) {
            next(); // go to 404 handler
        }
    });
});

// ✅ 404 Handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(publicPath, "404.html"), (err) => {
        if (err) {
            res.status(404).send("404 Not Found");
        }
    });
});

// ✅ Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});