import {
 useEffect,
 useState
}
from "react";

import {
 getStudentAttendance,
 getAttendancePercentage
}
from "../services/attendanceService";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MyAttendance() {

 const [attendance,
 setAttendance] =
 useState([]);

 const [percentage,
 setPercentage] =
 useState(0);

 useEffect(()=>{

  loadAttendance();

 },[]);

 const loadAttendance =
 async()=>{

  try{

   const studentId =
   localStorage.getItem(
    "studentId"
   );

   if(!studentId){
    return;
   }

   const attendanceRes =
   await getStudentAttendance(
    studentId
   );

   setAttendance(
    attendanceRes.data
   );

   const percentageRes =
   await getAttendancePercentage(
    studentId
   );

   setPercentage(
    percentageRes.data
    .percentage
   );

  }catch(error){

   console.log(error);

  }

 };

 return(

 <>
  <Sidebar />

  <div className="dashboard">

   <Navbar />

   <div
    className="dashboard-content"
   >

    <h1>
     My Attendance
    </h1>

    <div
     style={{
      marginBottom:"20px"
     }}
    >

     <h3>
      Attendance Percentage:
      {percentage}%
     </h3>

    </div>

    <table
     className="custom-table"
    >

     <thead>

      <tr>

       <th>Date</th>
       <th>Status</th>

      </tr>

     </thead>

     <tbody>

      {
       attendance.map(
       item=>(

        <tr
         key={item._id}
        >

         <td>

          {
           new Date(
            item.date
           )
           .toLocaleDateString()
          }

         </td>

         <td>

          {
           item.status
          }

         </td>

        </tr>

       ))
      }

     </tbody>

    </table>

   </div>

  </div>

 </>

 );

}

export default MyAttendance;