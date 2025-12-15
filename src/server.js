import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

const serverStartTime = Date.now();
let totalRequests = 0;

app.use((req, res, next) => {
  totalRequests++;
  next();
});

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

app.get("/metrics", (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - serverStartTime) / 1000);

  res.json({
    uptime_seconds: uptimeSeconds,
    total_requests: totalRequests,
    status: "ok"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
