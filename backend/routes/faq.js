const express = require('express');
const app = express();
const port = 3000;

// 1. Mock Data for the FAQs
// In a real application, this data would typically come from a database (e.g., MongoDB, PostgreSQL)
const faqs = [
    {
        id: 1,
        question: "What services do you offer?",
        answer: "We offer a full range of IT support services, including network setup, software installation, system optimization, data recovery, and hardware maintenance."
    },
    {
        id: 2,
        question: "How can I book a service appointment?",
        answer: "You can book an appointment directly through our website, call our support line at (555) 123-4567, or send an email to support@example.com."
    },
    {
        id: 3,
        question: "Do you provide remote support?",
        answer: "Yes, for many software and network issues, we can provide secure remote support to resolve your problem quickly without an on-site visit."
    },
    {
        id: 4,
        question: "What is your policy on data privacy and security?",
        answer: "We adhere to strict privacy policies. All data is handled with the utmost care, and any access for support is secured and temporary."
    }
];

// 2. Middleware for Cross-Origin Resource Sharing (CORS)
// This is necessary to allow your frontend (running on a different port/domain) to fetch data.
// In a production environment, you should restrict origins instead of using '*'.
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*'); 
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

// 3. API Endpoint to retrieve all FAQs
app.get('/api/faqs', (req, res) => {
    // Send the JSON array of FAQ items
    res.json(faqs);
});

// 4. Start the server
app.listen(port, () => {
    console.log(`FAQ Backend API listening at http://localhost:${port}`);
    console.log(`Access FAQ data at http://localhost:${port}/api/faqs`);
});
