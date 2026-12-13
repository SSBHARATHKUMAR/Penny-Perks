const mongoose =
require("mongoose");

const pricingSchema =
new mongoose.Schema({

  requestId:String,

  name:String,

  email:String,

  phone:String,

  company:String,

  projectType:String,

  budget:String,

  description:String,

  fileUrl:String,

  status:{
    type:String,
    default:"Pending"
  }

},{
  timestamps:true
});

module.exports =
mongoose.model(
  "PricingRequest",
  pricingSchema
);