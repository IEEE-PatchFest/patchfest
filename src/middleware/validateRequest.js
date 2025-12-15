// Validate POST request body
export const validateBody = (req, res, next) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      error: "Invalid request body",
    });
  }
  next();
};

// Validate URL params
export const validateParams = (paramName) => {
  return (req, res, next) => {
    if (!req.params[paramName]) {
      return res.status(400).json({
        error: `Missing URL parameter: ${paramName}`,
      });
    }
    next();
  };
};
