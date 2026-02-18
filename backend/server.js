const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "feedbacks.json";

app.post("/feedback", (req, res) => {
  const feedback = req.body;
  let data = [];

  if (fs.existsSync(FILE)) {
    data = JSON.parse(fs.readFileSync(FILE));
  }

  data.push(feedback);
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

  res.status(200).json({ message: "Feedback saved" });
});

app.get("/feedbacks", (req, res) => {
  let data = [];

  if (fs.existsSync(FILE)) {
    data = JSON.parse(fs.readFileSync(FILE));
  }

  res.json(data);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
