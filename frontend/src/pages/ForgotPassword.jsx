import { useState }
from "react";

import api
from "../services/api";

function ForgotPassword(){

 const [email,setEmail]
 =
 useState("");

 const submit =
 async()=>{

  try{

   const res =
   await api.post(

    "/password/forgot-password",

    {email}

   );

   alert(
    res.data.message
   );

  }catch(error){

   alert(
    "Error"
   );

  }

 };

 return(

  <div>

   <h1>
    Forgot Password
   </h1>

   <input

    type="email"

    placeholder="Email"

    value={email}

    onChange={(e)=>
     setEmail(
      e.target.value
     )
    }

   />

   <br/><br/>

   <button
    onClick={submit}
   >

    Send Reset Link

   </button>

  </div>

 );

}

export default ForgotPassword;