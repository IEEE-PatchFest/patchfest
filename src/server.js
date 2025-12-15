import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

// ---- Fallback route for unmatched paths ----
app.use((req, res) => {
  console.warn(`Unknown route accessed: ${req.method} ${req.originalUrl}`);

  res.status(404).json({
    error: "Not Found",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
