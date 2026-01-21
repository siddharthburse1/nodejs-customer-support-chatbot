const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const e = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

app.post("/chat", (req, res) => {
    const userMsg = req.body.message.toLowerCase();
    let botReply = "Sorry, I didn't understand. Can you please rephrase?";

    if (userMsg.includes("hello") || userMsg.includes("hi")) {
        botReply = "Hello! How can I assist you today?";
    }
    else if (userMsg.includes("service")) {
        botReply = "We provide chatbot development, web apps and automation services.";
    }
    else if (userMsg.includes("contact")) {
        botReply = "You can contact us at support@example.com";
    }
    else if (userMsg.includes("bye")) {
        botReply = "Goodbye! Have a great day!";
    }   
    res.json({ reply: botReply });
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});