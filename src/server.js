import express from "express";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Rate limiting ----
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // LOW number so you can see 429 easily
});

// Apply rate limiter to all routes
app.use(limiter);

// ---- Routes ----
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
