const express = require("express");
const router = express.Router();
const { createOrder, getOrders,getAll } = require("../Controller/orderController");

router.post("/create", createOrder); 
router.post("/get", getOrders); 
router.get("/getall", getAll);  

module.exports = router;