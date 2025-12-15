import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Routes ----
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});

app.get("/", (req, res) => {
  res.send("Backend starter running. Edit src/server.js to begin!");
});

// Example route to demonstrate error handling
app.get("/error", (req, res, next) => {
  const err = new Error("Something went wrong");
  err.statusCode = 500;
  err.code = "INTERNAL_SERVER_ERROR";
  next(err);
});

// ---- 404 handler ----
app.use((req, res, next) => {
  const err = new Error("Route not found");
  err.statusCode = 404;
  err.code = "NOT_FOUND";
  next(err);
});

// ---- Central error handler middleware ----
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    code: err.code || "INTERNAL_SERVER_ERROR",
    message: err.message || "An unexpected error occurred",
    timestamp: new Date().toISOString(),
  });
});

// ---- Start server ----
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
