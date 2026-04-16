// ============================================================
//  server.js  –  O2C Flow Backend
//  Uses Express + in-memory store (no MongoDB needed)
//  Start with:  node backend/server.js
// ============================================================

const express = require("express");
const cors    = require("cors");
const path    = require("path");

const customerRoutes = require("./routes/customers");
const productRoutes  = require("./routes/products");
const orderRoutes    = require("./routes/orders");
const invoiceRoutes  = require("./routes/invoices");
const paymentRoutes  = require("./routes/payments");

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());                        // allow frontend to call backend
app.use(express.json());                // parse JSON request bodies
app.use(express.static(path.join(__dirname, "../frontend"))); // serve HTML files

// ── API Routes ──────────────────────────────────────────────
app.use("/api/customers", customerRoutes);
app.use("/api/products",  productRoutes);
app.use("/api/orders",    orderRoutes);
app.use("/api/invoices",  invoiceRoutes);
app.use("/api/payments",  paymentRoutes);

// ── Catch-all: send index.html for any unknown route ───────
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(PORT, () => {
  console.log(`\n✅  O2C Flow server running at http://localhost:${PORT}`);
  console.log(`   Open that URL in your browser to use the app.\n`);
});
