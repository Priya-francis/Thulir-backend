const Order = require("../Model/orderModel");

exports.createOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      status: "Confirmed",
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order created successfully",
      order: newOrder,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const { userId } = req.body;
    const orders = await Order.find({ userId })
      .populate("items.productId")
      .sort({ createdAt: -1 });

    res.json({ orders }); // 👈 wrap inside an object
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getAll=async(req,res)=>{
    try{
        
        const Doc=await Order.find({})
        return res.json({Message:"successfully fetched data",Doc})
    }
    catch(err){
        return res.json({Message:"Something went wrong",error:err.message})
    }
}

