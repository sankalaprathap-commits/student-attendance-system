import jsPDF
from "jspdf";

import autoTable
from "jspdf-autotable";

export const exportAttendancePDF =
(data)=>{

 const doc =
 new jsPDF();

 autoTable(

  doc,

  {

   head:[

    [
     "Student",
     "Date",
     "Status"
    ]

   ],

   body:

   data.map(item=>[

    item.studentId?.name,

    new Date(
     item.date
    )
    .toLocaleDateString(),

    item.status

   ])

  }

 );

 doc.save(
  "Attendance_Report.pdf"
 );

};