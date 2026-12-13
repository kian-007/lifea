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






// const express = require("express");
// const cors = require("cors");
// const app = express();

// const CLIENT_URL = process.env.CLIENT_URL;
// const allowedOrigins = ["http://localhost:5173", CLIENT_URL].filter(Boolean);

// app.use(cors({ origin: allowedOrigins, credentials: true }));

Replace with your real Blob store address
// const BLOB_BASE_URL = "https://STORE-ID.public.blob.vercel-storage.com";

// const songs = [
  // "01-Strangers-By-Nature.mp3",
  // "02-Easy-On-Me.mp3",
  // "03-My-Little-Love.mp3",
  // "04-Cry-Your-Heart-Out.mp3",
  // "05-Oh-My-God.mp3",
  // "06-Can-I-Get-It.mp3",
  // "07-I-Drink-Wine.mp3",
  // "08-All-Night-Parking-Interlude.mp3",
  // "09-Woman-Like-Me.mp3",
  // "10-Hold-On.mp3",
// ];

// app.get("/", (req, res) => {
  // res.json({ message: "API is running" });
// });

// app.get("/api/songs", (req, res) => {
  // res.json(songs);
// });

// app.get("/music/:file", (req, res) => {
  // res.redirect(`${BLOB_BASE_URL}/${encodeURIComponent(req.params.file)}`);
// });

// if (process.env.VERCEL !== "1") {
  // app.listen(3000, () => console.log("server running at port 3000"));
// }

// module.exports = app;