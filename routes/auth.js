const express = require("express");
const router  = express.Router();
const { validateLogin, validateUser } = require("../middleware/validate");
const { register, login, getMe } = require("../controllers/authController");

// POST /api/auth/register
// POST /api/auth/login
// GET  /api/auth/me

router.post("/register", validateUser,  register);
router.post("/login",    validateLogin, login);
router.get("/me",        getMe);

module.exports = router;
