import express from "express";
import getStorage from "./storage/index.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


const storage = getStorage();

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Storage backend: " + (process.env.STORAGE || "file"));
});


app.get("/items", async (req, res) => {
  const items = await storage.getAll();
  res.json(items);
});

app.get("/items/:id", async (req, res) => {
  const it = await storage.get(req.params.id);
  if (!it) return res.status(404).json({ error: "not found" });
  res.json(it);
});

app.post("/items", async (req, res) => {
  const created = await storage.create(req.body || {});
  res.status(201).json(created);
});

app.put("/items/:id", async (req, res) => {
  const updated = await storage.update(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ error: "not found" });
  res.json(updated);
});

app.delete("/items/:id", async (req, res) => {
  const ok = await storage.delete(req.params.id);
  if (!ok) return res.status(404).json({ error: "not found" });
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Storage backend: ${process.env.STORAGE || "file"}`);
});
