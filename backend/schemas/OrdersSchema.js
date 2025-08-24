const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  stock: String,
  quantity: Number,
  price: Number,
});

module.exports = mongoose.model("Orders", OrderSchema);
