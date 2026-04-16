// ============================================================
//  store.js  –  In-Memory Database
//  All data lives here while the server is running.
//  Pre-loaded with 2 sample customers and 3 sample products
//  so you can demo the app immediately.
// ============================================================

const { v4: uuidv4 } = require("uuid");

// Helper: short readable ID
const shortId = (prefix) => prefix + "-" + uuidv4().slice(0, 6).toUpperCase();

// ── Seed Data ───────────────────────────────────────────────
const db = {
  customers: [
    { id: "C-001", name: "Aarav Shah",   email: "aarav@mail.com",  phone: "9876543210", address: "12 MG Road, Pune",       createdAt: "2025-01-10" },
    { id: "C-002", name: "Priya Menon",  email: "priya@mail.com",  phone: "9123456789", address: "45 Anna Salai, Chennai",  createdAt: "2025-01-12" },
  ],
  products: [
    { id: "P-001", name: "Office Chair",  price: 4500,  stock: 20, createdAt: "2025-01-10" },
    { id: "P-002", name: "Standing Desk", price: 12000, stock: 8,  createdAt: "2025-01-10" },
    { id: "P-003", name: "Laptop Stand",  price: 1800,  stock: 35, createdAt: "2025-01-10" },
  ],
  orders:   [],
  invoices: [],
  payments: [],
};

module.exports = { db, shortId };
