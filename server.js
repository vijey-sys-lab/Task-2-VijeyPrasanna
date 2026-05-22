const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/users");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health Check ────────────────────────────────────────
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DecodeLabs Backend API is running!",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      products: "/api/products",
      auth: "/api/auth",
    },
  });
});

// ── Routes ──────────────────────────────────────────────
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

// ── Error Handling ──────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Start Server ────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📋 API Docs: http://localhost:${PORT}/`);
});

module.exports = app;
