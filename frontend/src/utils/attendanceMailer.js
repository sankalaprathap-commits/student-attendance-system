const transporter =
require("../config/mail");

const sendWarning =
async(

 email,
 percentage

)=>{

 await transporter.sendMail({

  to:email,

  subject:
  "Attendance Warning",

  html:`

  <h2>
   Attendance Warning
  </h2>

  <p>

   Current Attendance:
   ${percentage}%

  </p>

  <p>

   Minimum Required:
   75%

  </p>

  `

 });

};

module.exports =
sendWarning;
if(percentage < 75){

 await sendWarning(

  student.email,

  percentage

 );

}