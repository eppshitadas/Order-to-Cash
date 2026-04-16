// ============================================================
//  routes/products.js
//  GET /api/products        – list all
//  POST /api/products       – add new
//  DELETE /api/products/:id – remove
// ============================================================

const express = require("express");
const router  = express.Router();
const { db, shortId } = require("../store");

// List all products
router.get("/", (req, res) => {
  res.json(db.products);
});

// Add a new product
router.post("/", (req, res) => {
  const { name, price, stock } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: "Name and Price are required." });
  }

  const product = {
    id:        shortId("P"),
    name,
    price:     Number(price),
    stock:     Number(stock) || 0,
    createdAt: new Date().toISOString().slice(0, 10),
  };

  db.products.push(product);
  res.status(201).json(product);
});

// Delete a product
router.delete("/:id", (req, res) => {
  const idx = db.products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Product not found." });

  db.products.splice(idx, 1);
  res.json({ message: "Product deleted." });
});

module.exports = router;
