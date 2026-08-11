const express = require("express");
const { protectAdmin } = require("../middleware/authMiddleware");
const {
  adminLogin,
  getInventory,
  updateInventory,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/adminController");

const router = express.Router();

router.post("/login", adminLogin);
router.get("/inventory", protectAdmin, getInventory);
router.put("/inventory/:id", protectAdmin, updateInventory);
router.get("/orders", protectAdmin, getAllOrders);
router.put("/orders/:id/status", protectAdmin, updateOrderStatus);

module.exports = router;
