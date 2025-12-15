import express from "express";
import validateBody from "./middleware/validateBody.js";
import validateParams from "./middleware/validateParams.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend running — validation middleware active. Routes: GET /health, POST /items, GET /items/:id");
});

app.post(
  "/items",
  validateBody({ name: { required: true, type: "string" }, qty: { required: true, type: "number" } }),
  (req, res) => {
    const { name, qty } = req.body;
    return res.status(201).json({ id: Date.now(), name, qty });
  }
);

app.get(
  "/items",
  (req, res) => {
    const items = [];
    return res.json(items);
  }
);

app.get(
  "/items/:id",
  validateParams({ id: { required: true, type: "number" } }),
  (req, res) => {
    const id = Number(req.params.id);
    return res.json({ id, name: `Item ${id}`, qty: 1 });
  }
);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
