import { useEffect, useState } from "react";

import {
  getTeachers,
  addTeacher,
  deleteTeacher,
  updateTeacher
} from "../services/teacherService";

function Teachers() {

  const [teachers, setTeachers] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
     assignedClass:""
  });

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    const res = await getTeachers();
    setTeachers(res.data);
  };

  const saveTeacher = async () => {

    if (editId) {

      await updateTeacher(
        editId,
        form
      );

      setEditId(null);

    } else {

      await addTeacher(form);

    }

    setForm({
      name: "",
      email: "",
      subject: "",
      phone: "",
      assignedClass:""
    });

    loadTeachers();
  };

  const removeTeacher = async (id) => {
    await deleteTeacher(id);
    loadTeachers();
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Teacher Management</h1>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value
          })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value
          })
        }
      />

      <input
        placeholder="Subject"
        value={form.subject}
        onChange={(e) =>
          setForm({
            ...form,
            subject: e.target.value
          })
        }
      />
      <select
  value={form.assignedClass}
  onChange={(e)=>
    setForm({
      ...form,
      assignedClass:e.target.value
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

      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) =>
          setForm({
            ...form,
            phone: e.target.value
          })
        }
      />

      <button onClick={saveTeacher}>
        {editId ? "Update Teacher" : "Add Teacher"}
      </button>

      <hr />
      

      <table className="custom-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Class</th>
    
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {teachers.map((teacher) => (

            <tr key={teacher._id}>

              <td>{teacher.name}</td>
              <td>{teacher.email}</td>
              <td>{teacher.subject}</td>
               <td>
    {teacher.assignedClass}
  </td>

              <td>{teacher.phone}</td>

              <td>

                <button
                  onClick={() => {

                    setEditId(
                      teacher._id
                    );

                    setForm({
                      name: teacher.name,
                      email: teacher.email,
                      subject: teacher.subject,
                      phone: teacher.phone,
                       assignedClass:
  teacher.assignedClass || ""
                    });

                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    removeTeacher(
                      teacher._id
                    )
                  }
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Teachers;