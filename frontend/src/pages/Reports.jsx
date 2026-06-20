import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUserGraduate,
  FaCheckCircle,
  FaTimesCircle,
  FaChartPie
} from "react-icons/fa";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
function Reports() {
  const navigate =
  useNavigate();
    const [selectedClass,
  setSelectedClass] =
  useState("");

  const [students,
  setStudents] =
  useState([]);
  const classes = [
    "Class 1",
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
    "Class 10"
  ];
  const loadClassReport =
(className) => {

  setSelectedClass(
    className
  );

  // temporary demo data

  setStudents([

    {
      _id:1,
      name:"Lakshmi",
      rollNumber:"101"
    },

    {
      _id:2,
      name:"Siva",
      rollNumber:"102"
    }

  ]);

};

  return (

    <>
      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="dashboard-content">

          <div className="reports-header">

            <h1>
              Attendance Reports
            </h1>

            <p>
              View attendance statistics and reports.
            </p>

          </div>

          <div className="report-cards">

            
        <div className="class-grid">

  {classes.map(item => (

    <div

      key={item}

      className="class-card"

      onClick={() =>
        navigate(
          `/class-report/${item}`
        )
      }

    >

      {item}

    </div>

  ))}

</div>
{selectedClass && (

<>

<div className="class-summary">

  <div className="summary-card">

    <h4>
      Total Students
    </h4>

    <h1>
      {students.length}
    </h1>

  </div>

  <div className="summary-card present">

    <h4>
      Present
    </h4>

    <h1>
      25
    </h1>

  </div>

  <div className="summary-card absent">

    <h4>
      Absent
    </h4>

    <h1>
      5
    </h1>

  </div>

  <div className="summary-card percentage">

    <h4>
      Attendance %
    </h4>

    <h1>
      83%
    </h1>

  </div>

</div>

<div className="report-table-card">

  <h2>

    {selectedClass}

    Students Report

  </h2>

  <table className="custom-table">

    <thead>

      <tr>

        <th>
          Name
        </th>

        <th>
          Roll No
        </th>

        <th>
          Attendance %
        </th>

      </tr>

    </thead>

    <tbody>

      {students.map(student => (

      <tr
        key={student._id}
      >

        <td>
          {student.name}
        </td>

        <td>
          {student.rollNumber}
        </td>

        <td>
          90%
        </td>

      </tr>

      ))}

    </tbody>

  </table>

</div>

</>

)}
          </div>
          <div className="report-card present">

              <FaCheckCircle size={40} />

              <h3>Present</h3>

              <h1>95</h1>

            </div>
            <div className="report-card absent">

              <FaTimesCircle size={40} />

              <h3>Absent</h3>

              <h1>25</h1>

            </div>
            <div className="report-card students">

              <FaUserGraduate size={40} />

              <h3>Total Students</h3>

              <h1>120</h1>

            </div>
            <div className="report-card percentage">

              <FaChartPie size={40} />

              <h3>Attendance %</h3>

              <h1>79%</h1>

            </div>
            
            
            

          <div className="report-table-card">

            <h2>
              Student Attendance Report
            </h2>

            <table className="custom-table">

              <thead>

                <tr>

                  <th>Name</th>

                  <th>Roll No</th>

                  <th>Status</th>

                  <th>Attendance %</th>

                </tr>

              </thead>

              <tbody>

                <tr>

                  <td>Lakshmi</td>

                  <td>101</td>

                  <td>
                    <span className="status-present">
                      Present
                    </span>
                  </td>

                  <td>90%</td>

                </tr>

                <tr>

                  <td>siva</td>

                  <td>102</td>

                  <td>
                    <span className="status-absent">
                      Absent
                    </span>
                  </td>

                  <td>65%</td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </>

  );

}

export default Reports;