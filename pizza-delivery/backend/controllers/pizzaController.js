const PizzaOption = require("../models/PizzaOption");

// GET /api/pizza/options
// Returns all builder options grouped by category, for the frontend's
// Step 1 (base) -> Step 2 (sauce) -> Step 3 (cheese) -> Step 4 (vegetables) flow
const getPizzaOptions = async (req, res) => {
  const options = await PizzaOption.find();
  const grouped = { base: [], sauce: [], cheese: [], vegetable: [] };
  options.forEach((opt) => grouped[opt.category].push(opt));
  res.json(grouped);
};

module.exports = { getPizzaOptions };
