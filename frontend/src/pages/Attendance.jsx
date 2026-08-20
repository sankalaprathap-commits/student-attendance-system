import { useEffect, useMemo, useState } from "react";

import {
  FaClipboardCheck,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
  FaSave,
  FaSearch,
  FaCalendarAlt,
  FaBook,
} from "react-icons/fa";

import { getStudents } from "../services/studentService";

import {
  getAttendance,
  saveBulkAttendance,
} from "../services/attendanceService";

import "../styles/attendance.scss";


function Attendance() {

  /*
  ========================================
  STATE
  ========================================
  */

  const [students, setStudents] = useState([]);

  const [attendance, setAttendance] = useState({});

  const [branch, setBranch] = useState("All");

  const [section, setSection] = useState("All");

  const [semester, setSemester] = useState("All");

  const [subject, setSubject] =
    useState("Data Structures");

  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");


  /*
  ========================================
  LOAD STUDENTS
  ========================================
  */

  useEffect(() => {

    let cancelled = false;

    const loadStudents = async () => {

      try {

        setLoading(true);

        const response =
          await getStudents();

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.students || [];

        if (!cancelled) {
          setStudents(data);

          if (data.length > 0) {
            setBranch((current) =>
              current === "All" ? data[0].branch : current
            );
            setSection((current) =>
              current === "All" ? data[0].section : current
            );
            setSemester((current) =>
              current === "All"
                ? String(data[0].semester)
                : current
            );
          }
        }

      } catch (error) {

        console.error(
          "Student loading error:",
          error
        );

      } finally {

        if (!cancelled) {
          setLoading(false);
        }

      }
    };

    loadStudents();

    return () => {
      cancelled = true;
    };

  }, []);


  /*
  ========================================
  BRANCH LIST
  ========================================
  */

  const branches = useMemo(() => {

    return [
      "All",
      ...new Set(
        students
          .map((student) =>
            student.branch
          )
          .filter(Boolean)
      ),
    ];

  }, [students]);


  /*
  ========================================
  SECTION LIST
  ========================================
  */

  const sections = useMemo(() => {

    return [
      "All",
      ...new Set(
        students
          .map((student) =>
            student.section
          )
          .filter(Boolean)
      ),
    ];

  }, [students]);


  /*
  ========================================
  SEMESTER LIST
  ========================================
  */

  const semesters = useMemo(() => {

    return [
      "All",
      ...Array.from(
        { length: 8 },
        (_, index) => String(index + 1)
      ),
    ];

  }, []);


  /*
  ========================================
  FILTER STUDENTS
  ========================================
  */

  const filteredStudents = useMemo(() => {

    return students.filter((student) => {

      const branchMatch =
        branch === "All" ||
        student.branch === branch;

      const sectionMatch =
        section === "All" ||
        student.section === section;

      const semesterMatch =
        semester === "All" ||
        String(student.semester) === semester;

      const searchMatch =
        !search.trim() ||
        student.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        student.rollNumber
          ?.toLowerCase()
          .includes(search.toLowerCase());

      return (
        branchMatch &&
        sectionMatch &&
        semesterMatch &&
        searchMatch
      );

    });

  }, [
    students,
    branch,
    section,
    semester,
    search,
  ]);


  /*
  ========================================
  LOAD EXISTING ATTENDANCE
  ========================================
  */

  useEffect(() => {

    let cancelled = false;

    const loadExistingAttendance =
      async () => {

        try {

          if (
            branch === "All" ||
            section === "All" ||
            semester === "All"
          ) {
            return;
          }

          const response =
            await getAttendance({
              branch,
              section,
              semester,
              subject,
              date,
            });

          const existing =
            Array.isArray(response.data)
              ? response.data
              : [];

          const attendanceMap = {};

          existing.forEach((item) => {

            attendanceMap[item.student || item.studentId] =
              item.status;

          });

          if (!cancelled) {
            setAttendance(attendanceMap);
          }

        } catch (error) {

          console.error(
            "Attendance loading error:",
            error
          );

        }

      };

    loadExistingAttendance();

    return () => {
      cancelled = true;
    };

  }, [
    branch,
    section,
    semester,
    subject,
    date,
  ]);


  /*
  ========================================
  MARK ATTENDANCE
  ========================================
  */

  const markAttendance = (
    studentId,
    status
  ) => {

    setAttendance((previous) => ({
      ...previous,
      [studentId]: status,
    }));

  };


  /*
  ========================================
  COUNTS
  ========================================
  */

  const presentCount =
    filteredStudents.filter(
      (student) =>
        attendance[student._id] ===
        "Present"
    ).length;


  const absentCount =
    filteredStudents.filter(
      (student) =>
        attendance[student._id] ===
        "Absent"
    ).length;


  const pendingCount =
    filteredStudents.length -
    presentCount -
    absentCount;


  /*
  ========================================
  SAVE ATTENDANCE
  ========================================
  */

  const handleSave = async () => {

    if (
      branch === "All" ||
      section === "All" ||
      semester === "All"
    ) {
      setMessage(
        "Please select Branch, Section and Semester."
      );

      return;
    }


    if (filteredStudents.length === 0) {

      setMessage(
        "No students found."
      );

      return;
    }


    if (
      filteredStudents.some(
        (student) =>
          !attendance[student._id]
      )
    ) {

      setMessage(
        "Please mark Present or Absent for every student."
      );

      return;
    }


    try {

      setSaving(true);

      setMessage("");


      const records =
        filteredStudents.map(
          (student) => ({

            student: student._id,

            studentName:
              student.name,

            rollNumber:
              student.rollNo,

            branch:
              student.branch,

            section:
              student.section,

            semester:
              Number(student.semester),

            subject,

            date,

            status:
              attendance[
                student._id
              ],

          })
        );


      await saveBulkAttendance(
        records
      );


      setMessage(
        "Attendance saved successfully."
      );

    } catch (error) {

      console.error(
        "Save attendance error:",
        error
      );

      setMessage(
        error.response?.data?.message ||
        "Failed to save attendance."
      );

    } finally {

      setSaving(false);

    }

  };


  /*
  ========================================
  UI
  ========================================
  */

  return (

    <div className="attendance-page">


      {/* =================================
          HEADER
      ================================= */}

      <div className="attendance-header">

        <div className="attendance-title">

          <div className="attendance-icon">
            <FaClipboardCheck />
          </div>

          <div>

            <h1>
              Attendance Management
            </h1>

            <p>
              Record and manage student
              attendance efficiently
            </p>

          </div>

        </div>


        <button
          className="save-attendance-btn"
          onClick={handleSave}
          disabled={saving}
        >

          <FaSave />

          {saving
            ? "Saving..."
            : "Save Attendance"}

        </button>

      </div>


      {/* =================================
          FILTER CARD
      ================================= */}

      <div className="attendance-filter-card">

        <div className="filter-title">

          <FaClipboardCheck />

          <div>

            <h2>
              Attendance Details
            </h2>

            <p>
              Select class information
              before marking attendance
            </p>

          </div>

        </div>


        <div className="filter-grid">


          {/* Branch */}

          <div className="filter-group">

            <label>
              Branch
            </label>

            <select
              value={branch}
              onChange={(e) =>
                setBranch(e.target.value)
              }
            >

              {branches.map(
                (item) => (

                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>

                )
              )}

            </select>

          </div>


          {/* Section */}

          <div className="filter-group">

            <label>
              Section
            </label>

            <select
              value={section}
              onChange={(e) =>
                setSection(e.target.value)
              }
            >

              {sections.map(
                (item) => (

                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>

                )
              )}

            </select>

          </div>


          {/* Semester */}

          <div className="filter-group">

            <label>
              Semester
            </label>

            <select
              value={semester}
              onChange={(e) =>
                setSemester(e.target.value)
              }
            >

              {semesters.map(
                (item) => (

                  <option
                    key={item}
                    value={item}
                  >

                    {item === "All"
                      ? "All Semesters"
                      : `Semester ${item}`}

                  </option>

                )
              )}

            </select>

          </div>


          {/* Subject */}

          <div className="filter-group">

            <label>
              Subject
            </label>

            <div className="input-with-icon">

              <FaBook />

              <input
                value={subject}
                onChange={(e) =>
                  setSubject(e.target.value)
                }
                placeholder="Subject"
              />

            </div>

          </div>


          {/* Date */}

          <div className="filter-group">

            <label>
              Date
            </label>

            <div className="input-with-icon">

              <FaCalendarAlt />

              <input
                type="date"
                value={date}
                onChange={(e) =>
                  setDate(e.target.value)
                }
              />

            </div>

          </div>

        </div>

      </div>


      {/* =================================
          STAT CARDS
      ================================= */}

      <div className="attendance-stats">


        <div className="attendance-stat-card">

          <div className="stat-icon total">
            <FaUsers />
          </div>

          <div>

            <span>
              Total Students
            </span>

            <strong>
              {filteredStudents.length}
            </strong>

          </div>

        </div>


        <div className="attendance-stat-card">

          <div className="stat-icon present">
            <FaCheckCircle />
          </div>

          <div>

            <span>
              Present
            </span>

            <strong>
              {presentCount}
            </strong>

          </div>

        </div>


        <div className="attendance-stat-card">

          <div className="stat-icon absent">
            <FaTimesCircle />
          </div>

          <div>

            <span>
              Absent
            </span>

            <strong>
              {absentCount}
            </strong>

          </div>

        </div>


        <div className="attendance-stat-card">

          <div className="stat-icon pending">
            <FaClipboardCheck />
          </div>

          <div>

            <span>
              Pending
            </span>

            <strong>
              {pendingCount}
            </strong>

          </div>

        </div>

      </div>


      {/* =================================
          MESSAGE
      ================================= */}

      {message && (

        <div className="attendance-message">

          {message}

        </div>

      )}


      {/* =================================
          STUDENT ATTENDANCE
      ================================= */}

      <div className="attendance-table-card">


        <div className="table-header">

          <div>

            <h2>
              Student Attendance
            </h2>

            <p>

              {branch !== "All"
                ? branch
                : "All Branches"}

              {" • "}

              {section !== "All"
                ? section
                : "All Sections"}

              {" • "}

              {semester !== "All"
                ? `Semester ${semester}`
                : "All Semesters"}

            </p>

          </div>


          <div className="table-actions">

            <div className="search-box">

              <FaSearch />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search student..."
              />

            </div>

          </div>

        </div>


        {loading ? (

          <div className="empty-state">
            Loading students...
          </div>

        ) : filteredStudents.length === 0 ? (

          <div className="empty-state">

            <FaUsers />

            <h3>
              No students found
            </h3>

            <p>
              Add students from the
              Students page first.
            </p>

          </div>

        ) : (

          <div className="attendance-table-wrapper">

            <table className="attendance-table">

              <thead>

                <tr>

                  <th>
                    #
                  </th>

                  <th>
                    Roll Number
                  </th>

                  <th>
                    Student
                  </th>

                  <th>
                    Branch
                  </th>

                  <th>
                    Section
                  </th>

                  <th>
                    Semester
                  </th>

                  <th>
                    Attendance
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredStudents.map(
                  (student, index) => (

                    <tr
                      key={student._id}
                    >

                      {/* Number */}

                      <td>

                        <span className="student-number">

                          {index + 1}

                        </span>

                      </td>


                      {/* Roll */}

                      <td>

                        <strong className="roll-number">

                          {student.rollNo}

                        </strong>

                      </td>


                      {/* Student */}

                      <td>

                        <div className="student-info">

                          <div className="student-avatar">

                            {student.name
                              ?.charAt(0)
                              .toUpperCase()}

                          </div>

                          <strong>
                            {student.name}
                          </strong>

                        </div>

                      </td>


                      {/* Branch */}

                      <td>

                        <span className="branch-badge">

                          {student.branch}

                        </span>

                      </td>


                      {/* Section */}

                      <td>

                        <span className="section-badge">

                          {student.section}

                        </span>

                      </td>


                      {/* Semester */}

                      <td>

                        <span className="semester-badge">

                          Sem {student.semester}

                        </span>

                      </td>


                      {/* Attendance */}

                      <td>

                        <div className="attendance-buttons">


                          <button
                            type="button"
                            className={`attendance-square present ${
                              attendance[
                                student._id
                              ] === "Present"
                                ? "active"
                                : ""
                            }`}
                            onClick={() =>
                              markAttendance(
                                student._id,
                                "Present"
                              )
                            }
                            title="Present"
                          >

                            <FaCheckCircle />

                          </button>


                          <button
                            type="button"
                            className={`attendance-square absent ${
                              attendance[
                                student._id
                              ] === "Absent"
                                ? "active"
                                : ""
                            }`}
                            onClick={() =>
                              markAttendance(
                                student._id,
                                "Absent"
                              )
                            }
                            title="Absent"
                          >

                            <FaTimesCircle />

                          </button>


                          <span
                            className={`status-text ${
                              attendance[
                                student._id
                              ]?.toLowerCase() || ""
                            }`}
                          >

                            {attendance[
                              student._id
                            ] || "Not Marked"}

                          </span>

                        </div>

                      </td>

                    </tr>

                  )
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );
}


export default Attendance;