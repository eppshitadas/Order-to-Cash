// ============================================================
//  routes/customers.js
//  GET /api/customers        – list all
//  POST /api/customers       – add new
//  DELETE /api/customers/:id – remove
// ============================================================

const express = require("express");
const router  = express.Router();
const { db, shortId } = require("../store");

// List all customers
router.get("/", (req, res) => {
  res.json(db.customers);
});

// Add a new customer
router.post("/", (req, res) => {
  const { name, email, phone, address } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and Email are required." });
  }

  const customer = {
    id:        shortId("C"),
    name,
    email,
    phone:     phone || "",
    address:   address || "",
    createdAt: new Date().toISOString().slice(0, 10),
  };

  db.customers.push(customer);
  res.status(201).json(customer);
});

// Delete a customer
router.delete("/:id", (req, res) => {
  const idx = db.customers.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Customer not found." });

  db.customers.splice(idx, 1);
  res.json({ message: "Customer deleted." });
});

module.exports = router;
