const mongoose = require("mongoose");

// Single collection tracks stock for every ingredient category.
// category: base | sauce | cheese | vegetable
const inventorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["base", "sauce", "cheese", "vegetable"],
      required: true,
    },
    stock: { type: Number, required: true, default: 100, min: 0 },
    lowStockNotified: { type: Boolean, default: false }, // avoid spamming admin
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inventory", inventorySchema);
