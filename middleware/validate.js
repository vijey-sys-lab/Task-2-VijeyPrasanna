// ────────────────────────────────────────────────────────
//  Validation Middleware — DecodeLabs Project 2
// ────────────────────────────────────────────────────────

/**
 * Validates user registration / creation body
 */
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  const errors = [];

  // Name validation
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("name is required and must be at least 2 characters.");
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("A valid email address is required.");
  }

  // Age validation (optional field, but if provided must be a number 1–120)
  if (age !== undefined) {
    const parsedAge = Number(age);
    if (isNaN(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      errors.push("age must be a number between 1 and 120.");
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  next();
};

/**
 * Validates product creation body
 */
const validateProduct = (req, res, next) => {
  const { name, price, category } = req.body;
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("Product name is required (min 2 chars).");
  }

  if (price === undefined || isNaN(Number(price)) || Number(price) < 0) {
    errors.push("price must be a non-negative number.");
  }

  if (!category || typeof category !== "string") {
    errors.push("category is required.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  next();
};

/**
 * Validates login body
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("A valid email is required.");
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    errors.push("password must be at least 6 characters.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors,
    });
  }

  next();
};

module.exports = { validateUser, validateProduct, validateLogin };
