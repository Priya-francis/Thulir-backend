const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const productSchema = new Schema({
  name: {
    type: String,
    required: true,   
    trim: true,
  },
  image: {
    type: String,
    default: "",      
  },
  price: {
    type: Number,
    required: true,   
    min: 0,           
  },
  desc: {
    type: String,
    trim: true,
    default: "",      
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,       
  },
}, { timestamps: true }); 

module.exports = model("Product", productSchema);
