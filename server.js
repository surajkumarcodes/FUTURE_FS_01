require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");


const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.use(cors());

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected..."))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// 👉 Frontend serve karne ke liye (agar tumhari index.html yahin hai)
app.use(express.static(path.join(__dirname)));

// ✅ Root Route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Contact Route
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // 👈 App Password hona chahiye
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "surajk02768@gmail.com",
      subject: `Portfolio Contact: ${name}`,
      text: `You got a new message from:

Name: ${name}
Email: ${email}
Message: ${message}`
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "✅ Email sent successfully!" });

  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ success: false, message: "error.message" });
  }
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
console.log("MONGO_URI:", process.env.MONGO_URI);
