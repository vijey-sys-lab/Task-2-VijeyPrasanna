const express = require("express");
const router  = express.Router();
const { validateProduct } = require("../middleware/validate");
const {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
} = require("../controllers/productController");

// GET  /api/products           → list all (supports ?category= & ?inStock= filters)
// POST /api/products           → create new product
// GET  /api/products/:id       → get single product
// DELETE /api/products/:id     → delete product

router.get("/",       getAllProducts);
router.post("/",      validateProduct, createProduct);
router.get("/:id",    getProductById);
router.delete("/:id", deleteProduct);

module.exports = router;
