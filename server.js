const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let contacts = [];

// GET API
app.get("/api/messages", (req, res) => {
    res.status(200).json(contacts);
});

// POST API
app.post("/api/messages", (req, res) => {

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const newMessage = {
        id: Date.now(),
        name,
        email,
        message
    };

    contacts.push(newMessage);

    res.status(201).json({
        success: true,
        data: newMessage
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});