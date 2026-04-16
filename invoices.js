// ============================================================
//  routes/invoices.js
//  GET  /api/invoices           – list all invoices
//  POST /api/invoices/:orderId  – generate invoice for a shipped order
// ============================================================

const express = require("express");
const router  = express.Router();
const { db, shortId } = require("../store");

// List all invoices
router.get("/", (req, res) => {
  res.json(db.invoices);
});

// Generate invoice for an order (order must be Shipped first)
router.post("/:orderId", (req, res) => {
  const order = db.orders.find(o => o.id === req.params.orderId);

  if (!order) return res.status(404).json({ error: "Order not found." });

  // ── O2C Rule: Only ship orders can be billed ─────────────
  if (order.status !== "Shipped") {
    return res.status(400).json({ error: "Order must be Shipped before generating an invoice." });
  }

  // Prevent duplicate invoice
  if (db.invoices.find(i => i.orderId === order.id)) {
    return res.status(400).json({ error: "Invoice already exists for this order." });
  }

  const invoice = {
    id:           shortId("INV"),
    orderId:      order.id,
    customerId:   order.customerId,
    customerName: order.customerName,
    productName:  order.productName,
    qty:          order.qty,
    unitPrice:    order.unitPrice,
    total:        order.total,
    status:       "Unpaid",          // Unpaid → Paid
    createdAt:    new Date().toISOString().slice(0, 10),
  };

  db.invoices.push(invoice);

  // Update order status to Invoiced
  order.status = "Invoiced";

  res.status(201).json(invoice);
});

module.exports = router;
