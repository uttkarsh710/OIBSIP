const express = require("express");
const { protectUser } = require("../middleware/authMiddleware");
const {
  createCheckoutOrder,
  verifyPayment,
  getMyOrders,
  getOrderById,
} = require("../controllers/orderController");

const router = express.Router();

router.post("/checkout", protectUser, createCheckoutOrder);
router.post("/verify-payment", protectUser, verifyPayment);
router.get("/mine", protectUser, getMyOrders);
router.get("/:id", protectUser, getOrderById);

module.exports = router;
