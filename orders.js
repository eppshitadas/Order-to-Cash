// ============================================================
//  routes/orders.js
//  GET  /api/orders          – list all orders
//  POST /api/orders          – create a new sales order
//  PUT  /api/orders/:id/ship – mark order as Shipped
// ============================================================

const express = require("express");
const router  = express.Router();
const { db, shortId } = require("../store");

// List all orders
router.get("/", (req, res) => {
  res.json(db.orders);
});

// Create a new Sales Order
router.post("/", (req, res) => {
  const { customerId, productId, qty } = req.body;

  // Basic validation
  if (!customerId || !productId || !qty) {
    return res.status(400).json({ error: "customerId, productId, qty are required." });
  }

  // Find customer and product
  const customer = db.customers.find(c => c.id === customerId);
  const product  = db.products.find(p => p.id === productId);

  if (!customer) return res.status(404).json({ error: "Customer not found." });
  if (!product)  return res.status(404).json({ error: "Product not found." });
  if (product.stock < qty) return res.status(400).json({ error: "Insufficient stock." });

  // Deduct stock
  product.stock -= Number(qty);

  const order = {
    id:           shortId("SO"),
    customerId:   customer.id,
    customerName: customer.name,
    productId:    product.id,
    productName:  product.name,
    qty:          Number(qty),
    unitPrice:    product.price,
    total:        product.price * Number(qty),
    status:       "Pending",         // Pending → Shipped → Invoiced → Paid
    createdAt:    new Date().toISOString().slice(0, 10),
    shippedAt:    null,
  };

  db.orders.push(order);
  res.status(201).json(order);
});

// Mark order as Shipped  (Delivery Processing)
router.put("/:id/ship", (req, res) => {
  const order = db.orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found." });
  if (order.status !== "Pending") {
    return res.status(400).json({ error: `Cannot ship an order with status: ${order.status}` });
  }

  order.status    = "Shipped";
  order.shippedAt = new Date().toISOString().slice(0, 10);
  res.json(order);
});

module.exports = router;
