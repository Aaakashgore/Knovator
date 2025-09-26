const express = require("express");
const cors = require("cors");
const app = express();
const PORT =  5000;

app.use(cors());
app.use(express.json());
app.use('/images', express.static('public/images'));

// In-memory product list
const PRODUCTS = [
  {
    id: "p1",
    name: "Wireless Headphones",
    image: "http://localhost:5000/images/headPhone-Img.jpg",
    description: "Comfortable wireless headphones with noise cancellation.",
    price: 1999
  },
  {
    id: "p2",
    name: "Smart Watch",
    image: "http://localhost:5000/images/Smart-watch.jpg",
    description: "Track your health and notifications without a phone.",
    price: 2999
  },
  {
    id: "p3",
    name: "Portable Speaker",
    image: "http://localhost:5000/images/E-speaker.jpg",
    description: "Water-resistant, powerful sound for outdoor parties.",
    price: 1299
  },
  {
    id: "p4",
    name: "E-Reader",
    image: "http://localhost:5000/images/E-Reader.jpg",
    description: "Compact e-ink display for reading ebooks comfortably.",
    price: 4999
  }
];

// GET /api/products
app.get("/api/products", (req, res) => {
  res.json({ success: true, products: PRODUCTS });
});

// POST /api/orders
app.post("/api/orders", (req, res) => {
  
  const { firstName, lastName, address, cart, total } = req.body || {};

  // Basic validation
  const errors = [];
  if (!firstName || typeof firstName !== "string" || !firstName.trim()) {
    errors.push("First name is required.");
  }
  if (!lastName || typeof lastName !== "string" || !lastName.trim()) {
    errors.push("Last name is required.");
  }
  if (!address || typeof address !== "string" || !address.trim()) {
    errors.push("Address is required.");
  }

  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  // Simulate order processing: print order to console
  const order = {
    id: `ord_${Date.now()}`,
    createdAt: new Date().toISOString(),
    customer: { firstName, lastName, address },
    cart: Array.isArray(cart) ? cart : [],
    total: typeof total === "number" ? total : null
  };

  console.log("New order received:", JSON.stringify(order, null, 2));

  // Respond with success
  res.json({ success: true, message: "Order placed successfully.", orderId: order.id });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
