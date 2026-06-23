const mongoose = require("mongoose");

const TeacherSchema = new mongoose.Schema(
{
name:{
type:String,
required:true
},

email:{
type:String,
required:true,
unique:true
},

subject:{
type:String,
required:true
},

assignedClass:{
type:String,
required:true
},

phone:{
type:String,
required:true
}
},
{
timestamps:true
}
);

module.exports = mongoose.model(
"Teacher",
TeacherSchema
);
