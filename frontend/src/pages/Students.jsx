import { useEffect, useMemo, useState } from "react";

import {
  FaSearch,
  FaUserGraduate,
  FaTrash,
  FaPlus,
  FaUsers,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";

import {
  getStudents,
  addStudent,
  deleteStudent,
} from "../services/studentService";

import "./students.scss";

function Students() {
  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    email: "",
    branch: "CSE",
    section: "Windows",
    semester: "1",
  });

  /* =================================
     PAGE LOAD
  ================================= */

  useEffect(() => {
    let ignore = false;

    getStudents()
      .then((response) => {
        if (!ignore) {
          setStudents(response.data);
        }
      })
      .catch((err) => {
        console.error(err);

        if (!ignore) {
          setError(
            "Unable to load students. Check backend server."
          );
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, []);

  /* =================================
     FORM CHANGE
  ================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =================================
     ADD STUDENT
  ================================= */

  const handleAddStudent = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.name.trim() ||
      !formData.rollNo.trim() ||
      !formData.email.trim()
    ) {
      setError("Please fill all student details.");
      return;
    }

    try {
      setSaving(true);

      const response = await addStudent(formData);

      /*
        IMPORTANT:
        Backend nundi vachina student
        immediate ga UI lo add chestunnam.
      */

      setStudents((prev) => [
        response.data.student,
        ...prev,
      ]);

      /* Clear form */

      setFormData({
        name: "",
        rollNo: "",
        email: "",
        branch: "CSE",
        section: "Windows",
        semester: "1",
      });

      setShowForm(false);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Failed to add student."
      );
    } finally {
      setSaving(false);
    }
  };

  /* =================================
     DELETE STUDENT
  ================================= */

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);

      setStudents((prev) =>
        prev.filter((student) => student._id !== id)
      );
    } catch (err) {
      console.error(err);

      setError("Failed to delete student.");
    }
  };

  /* =================================
     SEARCH
  ================================= */

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const text = `
        ${student.name}
        ${student.rollNo}
        ${student.email}
        ${student.branch}
        ${student.section}
        ${student.semester}
      `.toLowerCase();

      return text.includes(search.toLowerCase());
    });
  }, [students, search]);

  return (
    <div className="students-page">

      {/* =================================
          HEADER
      ================================= */}

      <div className="student-header">

        <div className="header-title">

          <div className="header-icon">
            <FaUserGraduate />
          </div>

          <div>
            <h1>Student Management</h1>

            <p>
              Manage students, branches, sections
              and semesters
            </p>
          </div>

        </div>

        <button
          className="top-add-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? <FaTimes /> : <FaPlus />}

          {showForm
            ? "Close"
            : "Add Student"}
        </button>

      </div>

      {/* =================================
          ERROR
      ================================= */}

      {error && (
        <div className="student-error">
          {error}
        </div>
      )}

      {/* =================================
          ADD STUDENT FORM
      ================================= */}

      {showForm && (
        <div className="student-form-card">

          <div className="card-title">
            <FaPlus />

            <h2>Add New Student</h2>
          </div>

          <form onSubmit={handleAddStudent}>

            <div className="form-row">

              {/* NAME */}

              <div className="form-group">

                <label>
                  Student Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter student name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>

              {/* ROLL NUMBER */}

              <div className="form-group">

                <label>
                  Roll Number
                </label>

                <input
                  type="text"
                  name="rollNo"
                  placeholder="Example: 22A01"
                  value={formData.rollNo}
                  onChange={handleChange}
                />

              </div>

              {/* EMAIL */}

              <div className="form-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="student@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              {/* BRANCH */}

              <div className="form-group">

                <label>
                  Branch
                </label>

                <div className="select-wrapper">

                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                  >

                    <option value="CSE">
                      CSE
                    </option>

                    <option value="ECE">
                      ECE
                    </option>

                    <option value="EEE">
                      EEE
                    </option>

                    <option value="MECH">
                      MECH
                    </option>

                    <option value="CIVIL">
                      CIVIL
                    </option>

                    <option value="AI&DS">
                      AI & DS
                    </option>

                  </select>

                  <FaChevronDown />

                </div>

              </div>

              {/* SECTION */}

              <div className="form-group">

                <label>
                  Section
                </label>

                <div className="select-wrapper">

                  <select
                    name="section"
                    value={formData.section}
                    onChange={handleChange}
                  >

                    <option value="Windows">
                      Windows
                    </option>

                    <option value="Ubuntu">
                      Ubuntu
                    </option>

                  </select>

                  <FaChevronDown />

                </div>

              </div>

              {/* SEMESTER */}

              <div className="form-group">

                <label>
                  Semester
                </label>

                <div className="select-wrapper">

                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                  >

                    <option value="1">
                      1st Semester
                    </option>

                    <option value="2">
                      2nd Semester
                    </option>

                    <option value="3">
                      3rd Semester
                    </option>

                    <option value="4">
                      4th Semester
                    </option>

                    <option value="5">
                      5th Semester
                    </option>

                    <option value="6">
                      6th Semester
                    </option>

                    <option value="7">
                      7th Semester
                    </option>

                    <option value="8">
                      8th Semester
                    </option>

                  </select>

                  <FaChevronDown />

                </div>

              </div>

            </div>

            <button
              type="submit"
              className="add-student-btn"
              disabled={saving}
            >

              <FaPlus />

              {saving
                ? "Saving..."
                : "Add Student"}

            </button>

          </form>

        </div>
      )}

      {/* =================================
          STATISTICS
      ================================= */}

      <div className="student-stat-card">

        <div className="stat-icon">
          <FaUsers />
        </div>

        <div>

          <span>
            Total Students
          </span>

          <strong>
            {students.length}
          </strong>

          <small>
            Permanently stored
          </small>

        </div>

      </div>

      {/* =================================
          STUDENT RECORDS
      ================================= */}

      <div className="records-card">

        <div className="records-header">

          <div className="records-title">

            <FaUsers />

            <h2>
              Student Records
            </h2>

          </div>

          <div className="search-box">

            <FaSearch />

            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>

        {/* =================================
            TABLE
        ================================= */}

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>No.</th>

                <th>Student</th>

                <th>Roll No.</th>

                <th>Email</th>

                <th>Branch</th>

                <th>Section</th>

                <th>Semester</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td
                    colSpan="8"
                    className="no-data"
                  >
                    Loading students...
                  </td>
                </tr>

              ) : filteredStudents.length === 0 ? (

                <tr>
                  <td
                    colSpan="8"
                    className="no-data"
                  >
                    No students found.
                  </td>
                </tr>

              ) : (

                filteredStudents.map(
                  (student, index) => (

                    <tr key={student._id}>

                      {/* NUMBER */}

                      <td>

                        <span className="student-number">
                          {index + 1}
                        </span>

                      </td>

                      {/* NAME */}

                      <td>

                        <div className="student-info">

                          <div className="student-avatar">

                            {student.name
                              ?.charAt(0)
                              ?.toUpperCase()}

                          </div>

                          <strong>
                            {student.name}
                          </strong>

                        </div>

                      </td>

                      {/* ROLL */}

                      <td>
                        {student.rollNo}
                      </td>

                      {/* EMAIL */}

                      <td>
                        {student.email}
                      </td>

                      {/* BRANCH */}

                      <td>

                        <span className="branch-badge">
                          {student.branch}
                        </span>

                      </td>

                      {/* SECTION */}

                      <td>

                        <span
                          className={`section-badge ${
                            student.section ===
                            "Ubuntu"
                              ? "ubuntu"
                              : "windows"
                          }`}
                        >
                          {student.section}
                        </span>

                      </td>

                      {/* SEMESTER */}

                      <td>

                        <span className="semester-badge">
                          Sem {student.semester}
                        </span>

                      </td>

                      {/* DELETE */}

                      <td>

                        <div className="action-buttons">

                          <button
                            className="delete-btn"
                            onClick={() =>
                              handleDelete(
                                student._id
                              )
                            }
                            title="Delete Student"
                          >
                            <FaTrash />
                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              )}

            </tbody>

          </table>

        </div>

        <div className="records-footer">

          Showing{" "}
          <strong>
            {filteredStudents.length}
          </strong>{" "}
          of{" "}
          <strong>
            {students.length}
          </strong>{" "}
          students

        </div>

      </div>

    </div>
  );
}

export default Students;