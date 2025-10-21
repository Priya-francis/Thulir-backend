const express = require("express");
const router = express.Router();
const cartController = require("../Controller/cartcontroller");

// Cart APIs
router.post("/add", cartController.addToCart);
router.get("/:userId", cartController.getCart);

// 🔹 Use POST for remove and take ids from body
router.post("/remove", cartController.removeFromCart);

module.exports = router;
