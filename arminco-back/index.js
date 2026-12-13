const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const app = express();

const CLIENT_URL = process.env.CLIENT_URL;
const allowedOrigins = ["http://localhost:5173", CLIENT_URL].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

const musicDir = path.join(__dirname, "musicSource");

app.use("/music", express.static(musicDir));

app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

app.get("/api/songs", (req, res) => {
  const files = fs
    .readdirSync(musicDir)
    .filter((f) => f.toLowerCase().endsWith(".mp3"));
  res.json(files);
});

app.listen(3000, () => console.log("server running at port 3000 "));
