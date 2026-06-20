const express =
require("express");

const router =
express.Router();

const jwt =
require("jsonwebtoken");

const User =
require("../models/User");

router.get(
 "/:token",
 async(req,res)=>{

  try{

   const decoded =
   jwt.verify(

    req.params.token,

    process.env.JWT_SECRET

   );

   await User.findByIdAndUpdate(

    decoded.id,

    {
     verified:true
    }

   );

   res.json({

    message:
    "Account Verified"

   });

  }catch(error){

   res.status(400)
   .json({
    message:
    "Invalid Token"
   });

  }

 });

module.exports =
router;