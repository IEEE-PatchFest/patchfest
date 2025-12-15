export default function validateBody(schema = {}) {
  return (req, res, next) => {
    const errors = [];
    const body = req.body || {};

    for (const [field, rules] of Object.entries(schema)) {
      const value = body[field];

      if (rules.required && (value === undefined || value === null || value === "")) {
        errors.push({ field, message: `${field} is required` });
        continue;
      }

      if (value !== undefined && value !== null && rules.type) {
        const t = typeof value;
        if (rules.type === "number" && t !== "number") {
          errors.push({ field, message: `${field} must be a number` });
        } else if (rules.type === "string" && t !== "string") {
          errors.push({ field, message: `${field} must be a string` });
        } else if (rules.type === "boolean" && t !== "boolean") {
          errors.push({ field, message: `${field} must be a boolean` });
        }
      }
    }

    if (errors.length) {
      return res.status(400).json({ errors });
    }

    return next();
  };
}
