const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema({

title:String,
price:Number,
location:String,
description:String,
image:String,
sellerEmail:String

});

module.exports = mongoose.model("Property",propertySchema);