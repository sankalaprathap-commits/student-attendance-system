import { useEffect, useState } from "react";

import {
  getStudents,
  addStudent,
  deleteStudent,
  updateStudent
} from "../services/studentService";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaUserGraduate,
  FaSearch,
  FaEdit,
  FaTrash
} from "react-icons/fa";

function Students() {

  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    rollNumber: "",
    course: "",
    semester: "",
    className: ""
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {

    try {

      const res =
      await getStudents();

      setStudents(res.data);

    } catch(error) {

      console.log(error);

    }

  };

  const saveStudent = async () => {

    try {

      if(editId){

        await updateStudent(
          editId,
          form
        );

        setEditId(null);

      } else {

        await addStudent(form);

      }

      setForm({

        name: "",
        email: "",
        rollNumber: "",
        course: "",
        semester: "",
        className:""
        

      });

      loadStudents();

    } catch(error){

      console.log(error);

    }

  };

  const removeStudent =
  async(id)=>{

    if(
      !window.confirm(
        "Delete Student?"
      )
    ) return;

    await deleteStudent(id);

    loadStudents();

  };

  return (

    <>
      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="dashboard-content">

          <div className="page-header">

            <h1>
              Students Management
            </h1>

            <p>
              Manage student records,
              courses and semesters.
            </p>

          </div>

          {/* Statistics */}

          <div className="stats-grid">

            <div className="stat-card">

              <FaUserGraduate
                size={40}
              />

              <div>

                <h4>
                  Total Students
                </h4>

                <h1>
                  {students.length}
                </h1>

              </div>

            </div>

          </div>

          {/* Search */}

          <div className="search-card">

            <FaSearch />

            <input
              type="text"
              placeholder="Search Student..."
              value={search}
              onChange={(e)=>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          {/* Form */}

          <div className="student-form-card">

            <h3>
              {
                editId
                ? "Update Student"
                : "Add Student"
              }
            </h3>

            <div className="form-grid">

              <input
                placeholder="Full Name"
                value={form.name}
                onChange={(e)=>
                  setForm({
                    ...form,
                    name:e.target.value
                  })
                }
              />

              <input
                placeholder="Email"
                value={form.email}
                onChange={(e)=>
                  setForm({
                    ...form,
                    email:e.target.value
                  })
                }
              />

              <input
                placeholder="Roll Number"
                value={form.rollNumber}
                onChange={(e)=>
                  setForm({
                    ...form,
                    rollNumber:e.target.value
                  })
                }
              />

              <input
                placeholder="Course"
                value={form.course}
                onChange={(e)=>
                  setForm({
                    ...form,
                    course:e.target.value
                  })
                }
              />

              <input
                placeholder="Semester"
                value={form.semester}
                onChange={(e)=>
                  setForm({
                    ...form,
                    semester:e.target.value
                  })
                }
              />
              <input
  placeholder="Course"
  value={form.course}
  onChange={(e) =>
    setForm({
      ...form,
      course: e.target.value
    })
  }
/>

<input
  placeholder="Semester"
  value={form.semester}
  onChange={(e) =>
    setForm({
      ...form,
      semester: e.target.value
    })
  }
/>

<select
  value={form.className}
  onChange={(e) =>
    setForm({
      ...form,
      className: e.target.value
    })
  }
>

  <option value="">
    Select Class
  </option>

  <option value="Class 1">
    Class 1
  </option>

  <option value="Class 2">
    Class 2
  </option>

  <option value="Class 3">
    Class 3
  </option>

  <option value="Class 4">
    Class 4
  </option>

  <option value="Class 5">
    Class 5
  </option>

  <option value="Class 6">
    Class 6
  </option>

  <option value="Class 7">
    Class 7
  </option>

  <option value="Class 8">
    Class 8
  </option>

  <option value="Class 9">
    Class 9
  </option>

  <option value="Class 10">
    Class 10
  </option>

</select>
<select
  value={form.className}
  onChange={(e)=>
    setForm({
      ...form,
      className:e.target.value
    })
  }
>
  <option value="">
    Select Class
  </option>

  <option value="Class 1">Class 1</option>
  <option value="Class 2">Class 2</option>
  <option value="Class 3">Class 3</option>
  <option value="Class 4">Class 4</option>
  <option value="Class 5">Class 5</option>
  <option value="Class 6">Class 6</option>
  <option value="Class 7">Class 7</option>
  <option value="Class 8">Class 8</option>
  <option value="Class 9">Class 9</option>
  <option value="Class 10">Class 10</option>
</select>

<button onClick={saveStudent}>

  {editId
    ? "Update Student"
    : "Add Student"}

</button>

            </div>

            <button
              className="save-btn"
              onClick={saveStudent}
            >
              {
                editId
                ? "Update Student"
                : "Add Student"
              }
            </button>

          </div>

          {/* Table */}

          <div className="table-card">

            <h3>
              Student Records
            </h3>

            <table className="custom-table">

              <thead>

                <tr>

                  <th>Name</th>
                  <th>Email</th>
                  <th>Roll No</th>
                  <th>Course</th>
                  <th>Semester</th>
                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {students

                  .filter((student)=>

                    student.name
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )

                  )

                  .map((student)=>(

                    <tr
                      key={student._id}
                    >

                      <td>
                        {student.name}
                      </td>

                      <td>
                        {student.email}
                      </td>

                      <td>
                        {student.rollNumber}
                      </td>

                      <td>
                        {student.course}
                      </td>

                      <td>
                        {student.semester}
                      </td>

                      <td>

                        <button
                          className="edit-btn"
                          onClick={()=>{

                            setEditId(
                              student._id
                            );

                            setForm({

                              name:
                              student.name,

                              email:
                              student.email,

                              rollNumber:
                              student.rollNumber,

                              course:
                              student.course,

                              semester:
                              student.semester,
                               className: student.className || ""

                            });

                          }}
                        >

                          <FaEdit />

                        </button>

                        <button
                          className="delete-btn"
                          onClick={()=>
                            removeStudent(
                              student._id
                            )
                          }
                        >

                          <FaTrash />

                        </button>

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

export default Students;