const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Inventory = require("../models/Inventory");
const Order = require("../models/Order");

const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

// POST /api/admin/login
// Deliberately NOT reachable from the user registration flow -
// admins are seeded directly in the DB (see backend/README.md).
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin || !(await admin.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = signToken(admin._id, "admin");
    res.json({ token, admin: { id: admin._id, name: admin.name, email: admin.email } });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

// GET /api/admin/inventory
const getInventory = async (req, res) => {
  const items = await Inventory.find().sort({ category: 1, name: 1 });
  res.json(items);
};

// PUT /api/admin/inventory/:id
// Manual stock update capability for each inventory item
const updateInventory = async (req, res) => {
  try {
    const { stock } = req.body;
    const item = await Inventory.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.stock = stock;
    // Reset the low-stock flag if an admin restocks above threshold
    if (stock >= Number(process.env.LOW_STOCK_THRESHOLD)) {
      item.lowStockNotified = false;
    }
    await item.save();

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

// GET /api/admin/orders
const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
};

// PUT /api/admin/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["Order Received", "In Kitchen", "Sent to Delivery", "Delivered"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json(order); // frontend picks this up via polling (see orderRoutes: GET /api/orders/:id)
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

module.exports = { adminLogin, getInventory, updateInventory, getAllOrders, updateOrderStatus };
