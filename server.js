const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Read database JSON
function readDB() {
  return JSON.parse(fs.readFileSync("db.json"));
}

function writeDB(data) {
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
}

// GET fuel prices
app.get("/api/fuel-prices", (req, res) => {
  const db = readDB();
  res.json(db.fuelPrices);
});

// UPDATE fuel prices
app.post("/api/fuel-prices", (req, res) => {
  const db = readDB();
  db.fuelPrices = req.body;
  writeDB(db);
  res.json({ message: "Fuel prices updated" });
});

// GET station info
app.get("/api/station-info", (req, res) => {
  const db = readDB();
  res.json(db.stationInfo);
});

// Contact form message
app.post("/api/contact", (req, res) => {
  const db = readDB();
  db.messages.push(req.body);
  writeDB(db);
  res.json({ message: "Message received" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
