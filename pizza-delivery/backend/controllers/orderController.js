const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/Order");
const Inventory = require("../models/Inventory");
const sendEmail = require("../utils/sendEmail");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /api/orders/checkout
// Step: "Order summary page before payment" -> creates a Razorpay order (test mode)
const createCheckoutOrder = async (req, res) => {
  try {
    const { base, sauce, cheese, vegetables, price } = req.body;
    if (!base || !sauce || !cheese || !price) {
      return res.status(400).json({ message: "Incomplete pizza selection" });
    }

    // Razorpay expects the amount in paise
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(price * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    // Save a pending order locally, linked to the Razorpay order id
    const order = await Order.create({
      user: req.user._id,
      pizza: { base, sauce, cheese, vegetables },
      price,
      payment: { razorpayOrderId: razorpayOrder.id, status: "pending" },
    });

    res.json({
      orderId: order._id,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    res.status(500).json({ message: "Checkout failed", error: err.message });
  }
};

// POST /api/orders/verify-payment
// Razorpay checkout integration (test mode - clicking "Success" confirms the order)
const verifyPayment = async (req, res) => {
  try {
    const { orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Signature check proves the payment really came from Razorpay
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      order.payment.status = "failed";
      await order.save();
      return res.status(400).json({ message: "Payment verification failed" });
    }

    order.payment.status = "paid";
    order.payment.razorpayPaymentId = razorpay_payment_id;
    await order.save();

    // ---- Stock automatically decremented after each order ----
    const ingredientNames = [order.pizza.base, order.pizza.sauce, order.pizza.cheese, ...order.pizza.vegetables];
    const items = await Inventory.find({ name: { $in: ingredientNames } });

    for (const item of items) {
      item.stock = Math.max(0, item.stock - 1);

      // ---- Automated low-stock email alert (also re-checked by the node-cron job) ----
      const threshold = Number(process.env.LOW_STOCK_THRESHOLD);
      if (item.stock < threshold && !item.lowStockNotified) {
        await sendEmail({
          to: process.env.ADMIN_ALERT_EMAIL,
          subject: `Low stock alert: ${item.name}`,
          html: `<p><strong>${item.name}</strong> (${item.category}) has dropped to ${item.stock} units, below the threshold of ${threshold}.</p>`,
        });
        item.lowStockNotified = true;
      }
      await item.save();
    }

    res.json({ message: "Payment verified, order confirmed", order });
  } catch (err) {
    res.status(500).json({ message: "Verification failed", error: err.message });
  }
};

// GET /api/orders/mine
const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

// GET /api/orders/:id
// Polled by the frontend dashboard for real-time-ish status updates
const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  // Users may only poll their own orders
  if (order.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized to view this order" });
  }

  res.json(order);
};

module.exports = { createCheckoutOrder, verifyPayment, getMyOrders, getOrderById };
