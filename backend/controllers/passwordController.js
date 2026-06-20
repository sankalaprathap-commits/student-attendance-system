const User =
require("../models/User");

const jwt =
require("jsonwebtoken");

const transporter =
require("../config/mail");

exports.forgotPassword =
async(req,res)=>{

 try{

  const {email}
  = req.body;

  const user =
  await User.findOne({
   email
  });

  if(!user){

   return res.status(404)
   .json({
    message:
    "User Not Found"
   });

  }

  const token =
  jwt.sign(

   {
    id:user._id
   },

   process.env.JWT_SECRET,

   {
    expiresIn:"15m"
   }

  );

  const resetLink =

  `http://localhost:5173/reset-password/${token}`;

  await transporter.sendMail({

   to:email,

   subject:
   "Reset Password",

   html:`

   <h2>
    Reset Password
   </h2>

   <a href="${resetLink}">
    Click Here
   </a>

   `

  });

  res.json({

   message:
   "Reset Link Sent"

  });

 }catch(error){

  res.status(500)
  .json(error);

 }

};