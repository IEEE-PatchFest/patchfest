import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const dataFilePath = path.resolve("data.json");

// ---- Helper functions ----
function readData() {
  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, JSON.stringify([]));
  }
  const raw = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}

// ---- Routes ----
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

// ---- CREATE new item/user/task ----
app.post("/create", (req, res) => {
  const body = req.body;

  // Validate request body
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({
      error: "Request body is required",
    });
  }

  const items = readData();

  const newItem = {
    id: Date.now().toString(),
    ...body,
  };

  items.push(newItem);
  writeData(items);

  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
