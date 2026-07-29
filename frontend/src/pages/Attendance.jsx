import { useCallback, useEffect, useState } from "react";
import { getStudents } from "../services/studentService";
import { markAttendance } from "../services/attendanceService";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FaSearch } from "react-icons/fa";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const [presentCount, setPresentCount] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [selectedClass, setSelectedClass] = useState("Class 1");

  const loadStudents = useCallback(async () => {
    try {
      const res = await getStudents();
      setStudents(res.data);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadStudents();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadStudents]);

  const saveAttendance = async (studentId, status) => {
    if (attendanceStatus[studentId]) {
      alert("Attendance already marked");
      return;
    }

    try {
      await markAttendance({
        studentId,
        date: new Date(),
        status,
      });

      setAttendanceStatus((prev) => ({
        ...prev,
        [studentId]: status,
      }));

      if (status === "Present") {
        setPresentCount((prev) => prev + 1);
      } else {
        setAbsentCount((prev) => prev + 1);
      }
    } catch (error) {
      console.error(error);
      alert("Failed To Save Attendance");
    }
  };

  const role = localStorage.getItem("role");
  const assignedClass = localStorage.getItem("assignedClass");

  return (
    <>
      <Sidebar />

      <div className="dashboard">
        <Navbar />

        <div className="dashboard-content">
          <div className="attendance-header">
            <h1>Attendance Management</h1>
            <p>Mark and manage student attendance.</p>
          </div>

          <div className="attendance-stats">
            <div className="present-stat-card">
              <h4>Present Students</h4>
              <h1>{presentCount}</h1>
            </div>

            <div className="absent-stat-card">
              <h4>Absent Students</h4>
              <h1>{absentCount}</h1>
            </div>
          </div>

          <div className="search-card">
            <FaSearch />

            <input
              type="text"
              placeholder="Search Student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="class-selector">
            {[
              "Class 1",
              "Class 2",
              "Class 3",
              "Class 4",
              "Class 5",
              "Class 6",
              "Class 7",
              "Class 8",
              "Class 9",
              "Class 10",
            ].map((item) => (
              <button
                key={item}
                className={
                  selectedClass === item
                    ? "class-btn active"
                    : "class-btn"
                }
                onClick={() => setSelectedClass(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="attendance-card">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Status</th>
                  <th>Mark Attendance</th>
                </tr>
              </thead>

              <tbody>
                {students
                  .filter((student) => {
                    if (role === "teacher") {
                      return student.className === assignedClass;
                    }

                    return student.className === selectedClass;
                  })
                  .filter((student) =>
                    student.name
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  )
                  .map((student) => (
                    <tr key={student._id}>
                      <td>{student.name}</td>
                      <td>{student.rollNumber}</td>

                      <td>
                        {attendanceStatus[student._id] === "Present" && (
                          <span className="status-present">
                            ✅ Present
                          </span>
                        )}

                        {attendanceStatus[student._id] === "Absent" && (
                          <span className="status-absent">
                            ❌ Absent
                          </span>
                        )}

                        {!attendanceStatus[student._id] && (
                          <span className="status-pending">
                            ⏳ Pending
                          </span>
                        )}
                      </td>

                      <td>
                        <div className="attendance-actions">
                          <button
                            className="present-btn"
                            disabled={attendanceStatus[student._id]}
                            onClick={() =>
                              saveAttendance(
                                student._id,
                                "Present"
                              )
                            }
                          >
                            ✓
                          </button>

                          <button
                            className="absent-btn"
                            disabled={attendanceStatus[student._id]}
                            onClick={() =>
                              saveAttendance(
                                student._id,
                                "Absent"
                              )
                            }
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default Attendance;