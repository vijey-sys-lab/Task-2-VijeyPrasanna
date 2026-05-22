// ────────────────────────────────────────────────────────
//  Products Controller — DecodeLabs Project 2
// ────────────────────────────────────────────────────────

let products = [
  { id: 1, name: "Laptop Pro",    price: 75000, category: "Electronics", inStock: true  },
  { id: 2, name: "Wireless Mouse",price: 1299,  category: "Electronics", inStock: true  },
  { id: 3, name: "Desk Chair",    price: 8500,  category: "Furniture",   inStock: false },
];
let nextId = 4;

// GET /api/products
const getAllProducts = (req, res) => {
  const { category, inStock } = req.query;
  let result = products;

  if (category) {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (inStock !== undefined) {
    const stockBool = inStock === "true";
    result = result.filter((p) => p.inStock === stockBool);
  }

  res.status(200).json({ success: true, count: result.length, data: result });
};

// GET /api/products/:id
const getProductById = (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found.`,
    });
  }

  res.status(200).json({ success: true, data: product });
};

// POST /api/products
const createProduct = (req, res) => {
  const { name, price, category, inStock } = req.body;

  const newProduct = {
    id: nextId++,
    name: name.trim(),
    price: Number(price),
    category: category.trim(),
    inStock: inStock !== undefined ? Boolean(inStock) : true,
  };

  products.push(newProduct);

  res.status(201).json({
    success: true,
    message: "Product created successfully.",
    data: newProduct,
  });
};

// DELETE /api/products/:id
const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${id} not found.`,
    });
  }

  products.splice(index, 1);
  res.status(200).json({
    success: true,
    message: `Product with id ${id} deleted.`,
  });
};

module.exports = { getAllProducts, getProductById, createProduct, deleteProduct };
