const express = require("express");
const { getPizzaOptions } = require("../controllers/pizzaController");

const router = express.Router();
router.get("/options", getPizzaOptions);

module.exports = router;
