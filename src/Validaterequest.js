// Validate POST request body
export function validateItemBody(req, res, next) {
  const body = req.body;

  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({
      error: "Request body is required"
    });
  }

  if (typeof body.name !== "string" || body.name.trim() === "") {
    return res.status(400).json({
      error: "Field 'name' must be a non-empty string"
    });
  }

  next();
}

// Validate URL param :id
export function validateIdParam(req, res, next) {
  const { id } = req.params;

  if (!id || typeof id !== "string") {
    return res.status(400).json({
      error: "Invalid or missing ID parameter"
    });
  }

  next();
}
