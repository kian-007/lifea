const express = require("express");
const pool = require("../db");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, phone, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof phone !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !phone.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (name.length > 100 || message.length > 1000) {
      return res.status(400).json({ message: "Input is too long" });
    }
    if (!/^[0-9+\s-]{7,20}$/.test(phone.trim())) {
      return res.status(400).json({ message: "Invalid phone number" });
    }

    await pool.query(
      "INSERT INTO contact_messages (name, phone, message) VALUES ($1, $2, $3)",
      [name.trim(), phone.trim(), message.trim()],
    );

    res.status(201).json({ message: "Message sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;
