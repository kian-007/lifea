const express = require("express");
const router = express.Router();

const BLOB_BASE_URL = "https://xc5slliiu7suh7jh.public.blob.vercel-storage.com";

const songs = [
  "01 Strangers By Nature.mp3",
  "02 Easy On Me.mp3",
  "03 My Little Love.mp3",
  "04 Cry Your Heart Out.mp3",
  "05 Oh My God.mp3",
  "06 Can I Get It.mp3",
  "07 I Drink Wine.mp3",
  "08 All Night Parking (Interlude).mp3",
  "09 Woman Like Me.mp3",
  "10 Hold On.mp3",
];

router.get("/api/songs", (req, res) => {
  res.json(songs);
});

router.get("/music/:file", (req, res) => {
  res.redirect(`${BLOB_BASE_URL}/${encodeURIComponent(req.params.file)}`);
});

module.exports = router;
