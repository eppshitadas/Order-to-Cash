// ============================================================
//  routes/payments.js
//  GET  /api/payments             – list all payments
//  POST /api/payments/:invoiceId  – mark invoice as paid
// ============================================================

const express = require("express");
const router  = express.Router();
const { db, shortId } = require("../store");

// List all payments
router.get("/", (req, res) => {
  res.json(db.payments);
});

// Pay an invoice
router.post("/:invoiceId", (req, res) => {
  const invoice = db.invoices.find(i => i.id === req.params.invoiceId);

  if (!invoice) return res.status(404).json({ error: "Invoice not found." });
  if (invoice.status === "Paid") {
    return res.status(400).json({ error: "Invoice is already paid." });
  }

  const payment = {
    id:           shortId("PAY"),
    invoiceId:    invoice.id,
    orderId:      invoice.orderId,
    customerName: invoice.customerName,
    amount:       invoice.total,
    method:       req.body.method || "Bank Transfer",
    paidAt:       new Date().toISOString().slice(0, 10),
  };

  db.payments.push(payment);

  // Mark invoice and order as Paid
  invoice.status = "Paid";
  const order = db.orders.find(o => o.id === invoice.orderId);
  if (order) order.status = "Paid";

  res.status(201).json(payment);
});

module.exports = router;
