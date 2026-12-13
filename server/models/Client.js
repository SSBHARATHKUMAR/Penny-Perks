const mongoose =
require("mongoose");

const clientSchema =
new mongoose.Schema({

  clientId:String,

  name:String,

  email:String,

  company:String,

  password:String,

  status:{
    type:String,
    default:"Active"
  }

},{
  timestamps:true
});

module.exports =
mongoose.model(
  "Client",
  clientSchema
);