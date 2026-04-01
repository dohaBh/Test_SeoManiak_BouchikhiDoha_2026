const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

const dataPath = path.join(__dirname, "data.json");

function getActivities() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(raw);
}

function saveActivities(activities) {
  fs.writeFileSync(dataPath, JSON.stringify(activities, null, 2), "utf-8");
}


app.get("/api/activity", (req, res) => {
  const activities = getActivities();
  const mood = req.query.mood;
  if (!activities[mood]) return res.status(400).json({ error: "Mood not found" });
  const randomIndex = Math.floor(Math.random() * activities[mood].length);
  res.json(activities[mood][randomIndex]);
});


app.get("/api/activities", (req, res) => {
  const activities = getActivities();
  const mood = req.query.mood;
  if (!activities[mood]) return res.status(400).json({ error: "Mood not found" });
  res.json(activities[mood]);
});


app.post("/api/activity", (req, res) => {
  const { mood, activity, color } = req.body;
  if (!mood || !activity) return res.status(400).json({ error: "Mood or activity missing" });

  const activities = getActivities();
  if (!activities[mood]) activities[mood] = [];
  activities[mood].push({ activity, color });
  saveActivities(activities);

  res.json({ success: true, activities: activities[mood] });
});


app.put("/api/activity", (req, res) => {
  const { mood, index, activity, color } = req.body;
  if (!mood || index === undefined || !activity) {
    return res.status(400).json({ error: "Mood, index ou activity manquant" });
  }

  const activities = getActivities();
  if (!activities[mood] || !activities[mood][index]) {
    return res.status(404).json({ error: "Activité introuvable" });
  }

  activities[mood][index] = { activity, color };
  saveActivities(activities);

  res.json({ success: true, updated: activities[mood][index] });
});


app.delete("/api/activity", (req, res) => {
  const { mood, index } = req.body;
  if (!mood || index === undefined) {
    return res.status(400).json({ error: "Mood ou index manquant" });
  }

  const activities = getActivities();
  if (!activities[mood] || !activities[mood][index]) {
    return res.status(404).json({ error: "Activité introuvable" });
  }

  activities[mood].splice(index, 1);
  saveActivities(activities);

  res.json({ success: true, activities: activities[mood] });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));