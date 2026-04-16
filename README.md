# O2C Flow — Order-to-Cash Simulator
### College Mini Project | SAP SD-style Business Process Demo

---

## 📌 What is this?

This is a **web application** that simulates the **Order-to-Cash (O2C)** business process — the same workflow used in SAP SD (Sales & Distribution).

**O2C Cycle:**
```
Customer → Sales Order → Delivery/Shipping → Invoice → Payment
```

You can add customers, add products, place orders, ship them, generate invoices, and record payments — all through a clean UI.

---

## 🛠️ Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | HTML, CSS, JavaScript (Vanilla)     |
| Backend  | Node.js + Express                   |
| Database | In-memory (no MongoDB needed) |

> ✅ No database setup required. Data lives in memory while the server runs.

---

## 🚀 Setup Instructions

### Step 1 — Make sure Node.js is installed
Download from https://nodejs.org (LTS version)

Check it works:
```bash
node --version
npm --version
```

### Step 2 — Clone or download this project
```bash
git clone https://github.com/YOUR_USERNAME/o2c-flow.git
cd o2c-flow
```

### Step 3 — Install dependencies
```bash
npm install
```

### Step 4 — Start the server
```bash
node backend/server.js
```

You'll see:
```
✅  O2C Flow server running at http://localhost:3000
```

### Step 5 — Open in browser
Go to: **http://localhost:3000**

---

## 📁 Folder Structure

```
o2c-flow/
│
├── package.json              ← project config & dependencies
│
├── frontend/
│   └── index.html            ← entire frontend (HTML + CSS + JS)
│
└── backend/
    ├── server.js             ← Express server entry point
    ├── store.js              ← in-memory database + seed data
    └── routes/
        ├── customers.js      ← GET/POST/DELETE /api/customers
        ├── products.js       ← GET/POST/DELETE /api/products
        ├── orders.js         ← GET/POST /api/orders, PUT /api/orders/:id/ship
        ├── invoices.js       ← GET /api/invoices, POST /api/invoices/:orderId
        └── payments.js       ← GET /api/payments, POST /api/payments/:invoiceId
```

---

## 🔄 How the O2C Workflow Works

### Step-by-step demo:

1. **Add a Customer** → Customers page → Fill form → Save
2. **Add a Product** → Products page → Fill form → Save
3. **Place a Sales Order** → Orders page → Select customer & product → Place Order
   - Status becomes: **Pending** 🟡
4. **Ship the Order** → Click "🚚 Ship" button
   - Status becomes: **Shipped** 🔵
5. **Generate Invoice** → Click "📤 Invoice" button (only available after shipping)
   - Status becomes: **Invoiced** 🟢
   - A new record appears in the Invoices page
6. **Record Payment** → Invoices page → Click "💳 Pay"
   - Status becomes: **Paid** ✅
   - Payment appears in the Payments ledger

> ⚠️ **The system prevents skipping steps** — you cannot invoice before shipping, and cannot pay before invoicing.

---

## 🌐 REST API Reference

| Method | Endpoint                        | Description                    |
|--------|---------------------------------|--------------------------------|
| GET    | /api/customers                  | List all customers             |
| POST   | /api/customers                  | Add a customer                 |
| DELETE | /api/customers/:id              | Delete a customer              |
| GET    | /api/products                   | List all products              |
| POST   | /api/products                   | Add a product                  |
| DELETE | /api/products/:id               | Delete a product               |
| GET    | /api/orders                     | List all orders                |
| POST   | /api/orders                     | Create a sales order           |
| PUT    | /api/orders/:id/ship            | Mark order as Shipped          |
| GET    | /api/invoices                   | List all invoices              |
| POST   | /api/invoices/:orderId          | Generate invoice for order     |
| GET    | /api/payments                   | List all payments              |
| POST   | /api/payments/:invoiceId        | Mark invoice as paid           |

---

## 🗃️ Data Model

```
Customer  { id, name, email, phone, address, createdAt }
Product   { id, name, price, stock, createdAt }
Order     { id, customerId, productId, qty, total, status, createdAt, shippedAt }
Invoice   { id, orderId, customerId, qty, total, status, createdAt }
Payment   { id, invoiceId, orderId, amount, method, paidAt }
```

---

## 🎓 SAP SD Mapping

| This App         | SAP SD Equivalent          |
|------------------|----------------------------|
| Customer Mgmt    | Customer Master (XD01)     |
| Product Catalog  | Material Master (MM01)     |
| Sales Order      | VA01 — Create Sales Order  |
| Ship Order       | VL01N — Outbound Delivery  |
| Generate Invoice | VF01 — Billing Document    |
| Record Payment   | F-28 — Incoming Payment    |

---

## 👤 Author

Made as a college mini project demonstrating the O2C business process.
