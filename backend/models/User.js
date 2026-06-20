const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    verified:{

 type:Boolean,

 default:false

},

  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  password:{
    type:String,
    required:true
  },

  role:{
    type:String,
    enum:[
      "admin",
      "teacher",
      "student"
    ],
    default:"student"
  },
  className: {
  type: String,
  default: "Class 1"
},

attendance: {
  type: Number,
  default: 0
}
  

},{
  timestamps:true
  
});

module.exports =
mongoose.model(
  "User",
  UserSchema
);