import { useMemo, useState } from "react";

import {
  FaChartBar,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
  FaDownload,
  FaPrint,
  FaChevronDown,
  FaCalendarAlt,
} from "react-icons/fa";

import "../styles/reports.scss";


// ============================================
// SAMPLE DATA
// ============================================

const students = [
  {
    id: 1,
    name: "Prathap",
    rollNumber: "23CSE001",
    branch: "CSE",
    section: "A",
    semester: 5,
    present: 72,
    absent: 8,
  },
  {
    id: 2,
    name: "Rohi",
    rollNumber: "23CSE002",
    branch: "CSE",
    section: "A",
    semester: 5,
    present: 68,
    absent: 12,
  },
  {
    id: 3,
    name: "Rahul",
    rollNumber: "23CSE003",
    branch: "CSE",
    section: "A",
    semester: 5,
    present: 60,
    absent: 20,
  },
  {
    id: 4,
    name: "Suresh",
    rollNumber: "23CSE004",
    branch: "CSE",
    section: "A",
    semester: 5,
    present: 75,
    absent: 5,
  },
  {
    id: 5,
    name: "Kiran",
    rollNumber: "23CSE005",
    branch: "CSE",
    section: "A",
    semester: 5,
    present: 55,
    absent: 25,
  },
];


// ============================================
// OPTIONS
// ============================================

const branches = [
  "All Branches",
  "CSE",
  "ECE",
  "EEE",
  "IT",
  "MECH",
  "CIVIL",
];

const sections = [
  "All Sections",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
];

const semesters = [
  "All Semesters",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
];


// ============================================
// COMPONENT
// ============================================

function Reports() {

  const [branch, setBranch] =
    useState("All Branches");

  const [section, setSection] =
    useState("All Sections");

  const [semester, setSemester] =
    useState("All Semesters");

  const [search, setSearch] =
    useState("");


  // ==========================================
  // FILTER
  // ==========================================

  const filteredStudents = useMemo(() => {

    return students.filter((student) => {

      const searchMatch =
        student.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        student.rollNumber
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const branchMatch =
        branch === "All Branches" ||
        student.branch === branch;

      const sectionMatch =
        section === "All Sections" ||
        student.section === section;

      const semesterMatch =
        semester === "All Semesters" ||
        String(student.semester) ===
          semester;

      return (
        searchMatch &&
        branchMatch &&
        sectionMatch &&
        semesterMatch
      );
    });

  }, [
    branch,
    section,
    semester,
    search,
  ]);


  // ==========================================
  // CALCULATIONS
  // ==========================================

  const totalStudents =
    filteredStudents.length;

  const totalPresent =
    filteredStudents.reduce(
      (sum, student) =>
        sum + student.present,
      0
    );

  const totalAbsent =
    filteredStudents.reduce(
      (sum, student) =>
        sum + student.absent,
      0
    );

  const totalClasses =
    totalPresent + totalAbsent;

  const overallPercentage =
    totalClasses === 0
      ? 0
      : Math.round(
          (totalPresent /
            totalClasses) *
            100
        );


  // ==========================================
  // EXPORT
  // ==========================================

  const exportReport = () => {

    alert(
      "Report export will be connected to the backend."
    );
  };


  // ==========================================
  // PRINT
  // ==========================================

  const printReport = () => {
    window.print();
  };


  return (

    <div className="reports-page">


      {/* =====================================
          HEADER
      ===================================== */}

      <div className="reports-header">

        <div className="reports-title">

          <div className="reports-icon">
            <FaChartBar />
          </div>

          <div>

            <h1>
              Attendance Reports
            </h1>

            <p>
              Analyze student attendance
              and academic performance
            </p>

          </div>

        </div>


        <div className="report-header-actions">

          <button
            onClick={printReport}
            className="print-btn"
          >
            <FaPrint />
            Print
          </button>

          <button
            onClick={exportReport}
            className="export-btn"
          >
            <FaDownload />
            Export Report
          </button>

        </div>

      </div>


      {/* =====================================
          FILTERS
      ===================================== */}

      <div className="report-filter-card">

        <div className="filter-title">

          <FaCalendarAlt />

          <div>
            <h2>
              Report Filters
            </h2>

            <p>
              Customize your attendance
              report
            </p>
          </div>

        </div>


        <div className="report-filters">


          {/* BRANCH */}

          <div className="report-filter">

            <label>
              Branch
            </label>

            <div className="report-select">

              <select
                value={branch}
                onChange={(e) =>
                  setBranch(
                    e.target.value
                  )
                }
              >

                {branches.map(
                  (item) => (
                    <option
                      key={item}
                    >
                      {item}
                    </option>
                  )
                )}

              </select>

              <FaChevronDown />

            </div>

          </div>


          {/* SECTION */}

          <div className="report-filter">

            <label>
              Section
            </label>

            <div className="report-select">

              <select
                value={section}
                onChange={(e) =>
                  setSection(
                    e.target.value
                  )
                }
              >

                {sections.map(
                  (item) => (
                    <option
                      key={item}
                    >
                      {item}
                    </option>
                  )
                )}

              </select>

              <FaChevronDown />

            </div>

          </div>


          {/* SEMESTER */}

          <div className="report-filter">

            <label>
              Semester
            </label>

            <div className="report-select">

              <select
                value={semester}
                onChange={(e) =>
                  setSemester(
                    e.target.value
                  )
                }
              >

                {semesters.map(
                  (item) => (
                    <option
                      key={item}
                    >
                      {item}
                    </option>
                  )
                )}

              </select>

              <FaChevronDown />

            </div>

          </div>


          {/* SEARCH */}

          <div className="report-search">

            <label>
              Search Student
            </label>

            <div>

              <FaSearch />

              <input
                type="text"
                placeholder="Name or roll number"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
              />

            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          SUMMARY CARDS
      ===================================== */}

      <div className="report-summary">


        <div className="report-stat">

          <div className="report-stat-icon blue">
            <FaUsers />
          </div>

          <div>
            <span>
              Total Students
            </span>

            <strong>
              {totalStudents}
            </strong>

            <small>
              Current selection
            </small>
          </div>

        </div>


        <div className="report-stat">

          <div className="report-stat-icon green">
            <FaCheckCircle />
          </div>

          <div>
            <span>
              Present Records
            </span>

            <strong>
              {totalPresent}
            </strong>

            <small>
              Total present days
            </small>
          </div>

        </div>


        <div className="report-stat">

          <div className="report-stat-icon red">
            <FaTimesCircle />
          </div>

          <div>
            <span>
              Absent Records
            </span>

            <strong>
              {totalAbsent}
            </strong>

            <small>
              Total absent days
            </small>
          </div>

        </div>


        <div className="report-stat">

          <div className="report-stat-icon purple">
            %
          </div>

          <div>
            <span>
              Overall Attendance
            </span>

            <strong>
              {overallPercentage}%
            </strong>

            <small>
              Average attendance
            </small>
          </div>

        </div>

      </div>


      {/* =====================================
          ANALYTICS
      ===================================== */}

      <div className="report-analytics">


        <div className="analytics-card">

          <div className="analytics-header">

            <div>
              <h2>
                Attendance Overview
              </h2>

              <p>
                Current attendance distribution
              </p>
            </div>

            <strong>
              {overallPercentage}%
            </strong>

          </div>


          <div className="progress-container">

            <div
              className="progress-bar"
              style={{
                width:
                  `${overallPercentage}%`,
              }}
            />

          </div>


          <div className="progress-labels">

            <span>
              Present
            </span>

            <span>
              Absent
            </span>

          </div>


          <div className="overview-bottom">

            <div>

              <span>
                Present
              </span>

              <strong>
                {totalPresent}
              </strong>

            </div>

            <div>

              <span>
                Absent
              </span>

              <strong>
                {totalAbsent}
              </strong>

            </div>

            <div>

              <span>
                Total Classes
              </span>

              <strong>
                {totalClasses}
              </strong>

            </div>

          </div>

        </div>


        {/* MONTHLY */}

        <div className="analytics-card monthly-card">

          <div className="analytics-header">

            <div>
              <h2>
                Monthly Attendance
              </h2>

              <p>
                Attendance trend
              </p>
            </div>

          </div>


          <div className="monthly-bars">

            <div className="month-item">

              <span>
                Jan
              </span>

              <div className="bar">
                <div
                  style={{
                    height: "88%",
                  }}
                />
              </div>

              <strong>
                88%
              </strong>

            </div>


            <div className="month-item">

              <span>
                Feb
              </span>

              <div className="bar">
                <div
                  style={{
                    height: "92%",
                  }}
                />
              </div>

              <strong>
                92%
              </strong>

            </div>


            <div className="month-item">

              <span>
                Mar
              </span>

              <div className="bar">
                <div
                  style={{
                    height: "84%",
                  }}
                />
              </div>

              <strong>
                84%
              </strong>

            </div>


            <div className="month-item">

              <span>
                Apr
              </span>

              <div className="bar">
                <div
                  style={{
                    height: "90%",
                  }}
                />
              </div>

              <strong>
                90%
              </strong>

            </div>


            <div className="month-item">

              <span>
                May
              </span>

              <div className="bar">
                <div
                  style={{
                    height: "94%",
                  }}
                />
              </div>

              <strong>
                94%
              </strong>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          STUDENT REPORT TABLE
      ===================================== */}

      <div className="student-report-card">

        <div className="student-report-header">

          <div>
            <h2>
              Student Attendance Report
            </h2>

            <p>
              Detailed attendance performance
            </p>
          </div>

          <span className="record-count">
            {filteredStudents.length}
            {" "}
            Records
          </span>

        </div>


        <div className="report-table-wrapper">

          <table className="report-table">

            <thead>

              <tr>

                <th>#</th>

                <th>
                  Student
                </th>

                <th>
                  Roll Number
                </th>

                <th>
                  Branch
                </th>

                <th>
                  Section
                </th>

                <th>
                  Present
                </th>

                <th>
                  Absent
                </th>

                <th>
                  Attendance
                </th>

                <th>
                  Status
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredStudents.map(
                (student, index) => {

                  const total =
                    student.present +
                    student.absent;

                  const percentage =
                    Math.round(
                      (student.present /
                        total) *
                        100
                    );

                  return (

                    <tr
                      key={student.id}
                    >

                      <td>
                        <span className="report-number">
                          {index + 1}
                        </span>
                      </td>


                      <td>

                        <div className="report-student">

                          <div className="report-avatar">
                            {student.name
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <strong>
                            {student.name}
                          </strong>

                        </div>

                      </td>


                      <td>
                        {student.rollNumber}
                      </td>


                      <td>
                        <span className="report-branch">
                          {student.branch}
                        </span>
                      </td>


                      <td>
                        {student.section}
                      </td>


                      <td>
                        <span className="present-value">
                          {student.present}
                        </span>
                      </td>


                      <td>
                        <span className="absent-value">
                          {student.absent}
                        </span>
                      </td>


                      <td>

                        <div className="attendance-progress">

                          <div>

                            <span
                              style={{
                                width:
                                  `${percentage}%`,
                              }}
                            />

                          </div>

                          <strong>
                            {percentage}%
                          </strong>

                        </div>

                      </td>


                      <td>

                        {percentage >= 75 ? (

                          <span className="status-good">
                            Good
                          </span>

                        ) : (

                          <span className="status-warning">
                            Low
                          </span>

                        )}

                      </td>

                    </tr>

                  );
                }
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Reports;