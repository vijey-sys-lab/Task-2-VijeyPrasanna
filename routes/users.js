const express = require("express");
const router  = express.Router();
const { validateUser } = require("../middleware/validate");
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// GET  /api/users          → list all (supports ?name= query)
// POST /api/users          → create new user
// GET  /api/users/:id      → get single user
// PUT  /api/users/:id      → update user
// DELETE /api/users/:id   → delete user

router.get("/",        getAllUsers);
router.post("/",       validateUser, createUser);
router.get("/:id",     getUserById);
router.put("/:id",     updateUser);
router.delete("/:id",  deleteUser);

module.exports = router;
