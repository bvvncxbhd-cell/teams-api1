const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const teams = [
  { id: 1, name: "محمد عبدالباقي احمد" },
  { id: 2, name: "محمد رمضان عبدالمنعم" },
  { id: 3, name: "ريفان مجدي بطرس" },
  { id: 4, name: "كيرلس عاطف موسي" },
  { id: 5, name: "يوسف احمد توفيق" }
];

// health check
app.get("/", (req, res) => res.send("Teams API is running ✅"));

// full objects
app.get("/api/teams", (req, res) => res.json({ data: teams }));

// names only
app.get("/api/team-names", (req, res) => res.json({ data: teams.map(t => t.name) }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
