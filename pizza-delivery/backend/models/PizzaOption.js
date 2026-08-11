const mongoose = require("mongoose");

// Seed data model for the pizza builder options (5 bases, 5 sauces, cheeses, veggies)
const pizzaOptionSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ["base", "sauce", "cheese", "vegetable"],
    required: true,
  },
  name: { type: String, required: true },
  extraCost: { type: Number, default: 0 },
});

module.exports = mongoose.model("PizzaOption", pizzaOptionSchema);
