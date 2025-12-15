import express from "express";
import storage from "./storage/index.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

app.post("/items", (req, res) => {
  const item = storage.add(req.body);
  res.status(201).json(item);
});

app.get("/items", (req, res) => {
  res.json(storage.getAll());
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
