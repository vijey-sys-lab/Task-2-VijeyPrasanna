// ────────────────────────────────────────────────────────
//  Auth Controller — DecodeLabs Project 2
//  NOTE: No real JWT / bcrypt — simplified for internship scope
// ────────────────────────────────────────────────────────

const registeredUsers = [
  { id: 1, email: "admin@decodelabs.com", password: "admin123", role: "admin" },
];
let nextId = 2;

// POST /api/auth/register
const register = (req, res) => {
  const { name, email, password } = req.body;

  // Check if already registered
  const exists = registeredUsers.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Email already registered.",
    });
  }

  const newUser = {
    id: nextId++,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password, // In production: always hash with bcrypt!
    role: "user",
  };

  registeredUsers.push(newUser);

  // Return user without password
  const { password: _, ...safeUser } = newUser;

  res.status(201).json({
    success: true,
    message: "Registration successful!",
    data: safeUser,
    // In production: return a JWT token here
    token: `mock-token-${safeUser.id}-${Date.now()}`,
  });
};

// POST /api/auth/login
const login = (req, res) => {
  const { email, password } = req.body;

  const user = registeredUsers.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u.password === password   // In production: bcrypt.compare()
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password.",
    });
  }

  const { password: _, ...safeUser } = user;

  res.status(200).json({
    success: true,
    message: "Login successful!",
    data: safeUser,
    // In production: return a signed JWT token here
    token: `mock-token-${safeUser.id}-${Date.now()}`,
  });
};

// GET /api/auth/me  (mock — just echoes what would be decoded from JWT)
const getMe = (req, res) => {
  res.status(200).json({
    success: true,
    message: "This endpoint would return the logged-in user from a JWT token.",
    tip: "In production, decode the Authorization Bearer token and return the user.",
  });
};

module.exports = { register, login, getMe };
