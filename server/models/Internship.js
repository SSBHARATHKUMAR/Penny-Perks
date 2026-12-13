const mongoose =
require("mongoose");

const internshipSchema =
new mongoose.Schema({

  applicationId:String,

  fullName:String,

  email:String,

  phone:String,

  college:String,

  degree:String,

  cgpa:String,

  skills:[String],

  github:String,

  linkedin:String,

  portfolio:String,

  resumeUrl:String,

  internshipRole:String,

  status:{
    type:String,
    default:"Applied"
  }

},{
  timestamps:true
});

module.exports =
mongoose.model(
  "Internship",
  internshipSchema
);