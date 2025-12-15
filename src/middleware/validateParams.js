export default function validateParams(schema = {}) {
  return (req, res, next) => {
    const errors = [];
    const params = req.params || {};

    for (const [field, rules] of Object.entries(schema)) {
      const value = params[field];

      if (rules.required && (value === undefined || value === null || value === "")) {
        errors.push({ field, message: `${field} is required` });
        continue;
      }

      if (value !== undefined && value !== null && rules.type) {
        if (rules.type === "number") {
          const n = Number(value);
          if (!Number.isFinite(n)) {
            errors.push({ field, message: `${field} must be a number` });
          }
        } else if (rules.type === "boolean") {
          if (!(value === 'true' || value === 'false')) {
            errors.push({ field, message: `${field} must be a boolean ('true' or 'false')` });
          }
        } else if (rules.type === "string") {
        }
      }
    }

    if (errors.length) {
      return res.status(400).json({ errors });
    }

    return next();
  };
}
