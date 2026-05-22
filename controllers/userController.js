// ────────────────────────────────────────────────────────
//  Users Controller — DecodeLabs Project 2
//  In-memory data store (no database required for this project)
// ────────────────────────────────────────────────────────

let users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", age: 22 },
  { id: 2, name: "Bob Smith",     email: "bob@example.com",   age: 25 },
  { id: 3, name: "Carol Davis",   email: "carol@example.com", age: 28 },
];
let nextId = 4;

// GET /api/users
const getAllUsers = (req, res) => {
  const { name } = req.query;

  let result = users;
  if (name) {
    result = users.filter((u) =>
      u.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
};

// GET /api/users/:id
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with id ${id} not found.`,
    });
  }

  res.status(200).json({ success: true, data: user });
};

// POST /api/users
const createUser = (req, res) => {
  const { name, email, age } = req.body;

  // Check duplicate email
  const exists = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (exists) {
    return res.status(400).json({
      success: false,
      message: "A user with this email already exists.",
    });
  }

  const newUser = {
    id: nextId++,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    age: age ? Number(age) : null,
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully.",
    data: newUser,
  });
};

// PUT /api/users/:id
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `User with id ${id} not found.`,
    });
  }

  const { name, email, age } = req.body;
  users[index] = {
    ...users[index],
    ...(name  && { name: name.trim() }),
    ...(email && { email: email.toLowerCase().trim() }),
    ...(age   && { age: Number(age) }),
  };

  res.status(200).json({
    success: true,
    message: "User updated successfully.",
    data: users[index],
  });
};

// DELETE /api/users/:id
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `User with id ${id} not found.`,
    });
  }

  users.splice(index, 1);

  res.status(200).json({
    success: true,
    message: `User with id ${id} deleted successfully.`,
  });
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
