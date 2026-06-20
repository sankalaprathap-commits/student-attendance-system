import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function ClassReport() {

  const { className } = useParams();

  const [students, setStudents] =
    useState([]);

  useEffect(() => {

    loadClassStudents();

  }, [className]);

  const loadClassStudents = async () => {

    // Later replace with API call

    if (className === "Class 1") {

      setStudents([
        {
          _id: 1,
          name: "Rahul",
          rollNumber: "101",
          attendance: "92%"
        },
        {
          _id: 2,
          name: "Kiran",
          rollNumber: "102",
          attendance: "88%"
        }
      ]);

    }

    else if (className === "Class 2") {

      setStudents([
        {
          _id: 3,
          name: "Siva",
          rollNumber: "201",
          attendance: "95%"
        }
      ]);

    }

    else {

      setStudents([]);

    }

  };

  return (

    <>
      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="dashboard-content">

          <h1>
            {className} Attendance Report
          </h1>

          <table className="custom-table">

            <thead>

              <tr>

                <th>Name</th>

                <th>Roll No</th>

                <th>Attendance %</th>

              </tr>

            </thead>

            <tbody>

              {students.map(student => (

                <tr key={student._id}>

                  <td>{student.name}</td>

                  <td>{student.rollNumber}</td>

                  <td>{student.attendance}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </>

  );

}

export default ClassReport;