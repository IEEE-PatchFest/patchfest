import express from "express";
import { validateBody, validateParams } from "./middleware/validateRequest.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

// ---- Example POST route with body validation ----
app.post("/users", validateBody, (req, res) => {
  res.status(201).json({
    message: "User created",
    data: req.body,
  });
});

// ---- Example route with URL param validation ----
app.get("/users/:id", validateParams("id"), (req, res) => {
  res.json({
    userId: req.params.id,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
