const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({

title:String,
price:Number,
location:String,
description:String,
image:String,
sellerEmail:String,

owner:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
},

contactEmail:String,

propertyType:String

})

module.exports = mongoose.model("Property",PropertySchema);