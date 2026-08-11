// Run with: node seed/seed.js
// Populates pizza builder options + inventory stock, and creates one admin account.
require("dotenv").config();
const connectDB = require("../config/db");
const PizzaOption = require("../models/PizzaOption");
const Inventory = require("../models/Inventory");
const Admin = require("../models/Admin");

const bases = ["Thin Crust", "Thick Crust", "Cheese Burst", "Wheat Thin", "Gluten Free"];
const sauces = ["Tomato", "BBQ", "Pesto", "Alfredo", "Peri Peri"];
const cheeses = ["Mozzarella", "Cheddar", "Vegan Cheese"];
const vegetables = ["Onion", "Capsicum", "Mushroom", "Corn", "Olives", "Jalapeno"];

const run = async () => {
  await connectDB();

  await PizzaOption.deleteMany();
  await Inventory.deleteMany();

  const optionDocs = [
    ...bases.map((name) => ({ category: "base", name })),
    ...sauces.map((name) => ({ category: "sauce", name })),
    ...cheeses.map((name) => ({ category: "cheese", name })),
    ...vegetables.map((name) => ({ category: "vegetable", name })),
  ];
  await PizzaOption.insertMany(optionDocs);

  // Seed matching inventory stock for every option (default 50 units each)
  const inventoryDocs = optionDocs.map((opt) => ({
    category: opt.category,
    name: opt.name,
    stock: 50,
  }));
  await Inventory.insertMany(inventoryDocs);

  // Create a default admin if one doesn't already exist
  const existingAdmin = await Admin.findOne({ email: "admin@pizzadelivery.com" });
  if (!existingAdmin) {
    await Admin.create({
      name: "Default Admin",
      email: "admin@pizzadelivery.com",
      password: "Admin@12345", // change after first login
    });
    console.log("Default admin created: admin@pizzadelivery.com / Admin@12345");
  }

  console.log(`Seeded ${optionDocs.length} pizza options + inventory items.`);
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
