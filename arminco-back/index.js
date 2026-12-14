const express = require("express");
const cors = require("cors");
const songsRouter = require("./routes/songs");
const contactRouter = require("./routes/contact");
const app = express();

const CLIENT_URL = process.env.CLIENT_URL;
const allowedOrigins = ["http://localhost:5173", CLIENT_URL].filter(Boolean);

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

app.use(songsRouter);
app.use("/api/contact", contactRouter);

if (process.env.VERCEL !== "1") {
  app.listen(3000, () => console.log("server running at port 3000"));
}

module.exports = app;
