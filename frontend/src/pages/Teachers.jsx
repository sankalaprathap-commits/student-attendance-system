import { useEffect, useState } from "react";

import {
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher
} from "../services/teacherService";

function Teachers() {

  const [teachers, setTeachers] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    assignedClass: "",
    phone: ""
  });

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const res = await getTeachers();
      setTeachers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveTeacher = async () => {
    try {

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
        assignedClass: "",
        phone: ""
      });

      loadTeachers();

    } catch (error) {

      console.log(error);
      alert("Failed to save teacher");

    }
  };

  const removeTeacher = async (id) => {

    if (!window.confirm("Delete Teacher?")) {
      return;
    }

    try {

      await deleteTeacher(id);

      loadTeachers();

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Teacher Management</h1>

      <div
        style={{
          display: "grid",
          gap: "10px",
          marginBottom: "20px"
        }}
      >

        <input
          type="text"
          placeholder="Teacher Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
        />

        <input
          type="email"
          placeholder="Teacher Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />

        <input
          type="text"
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
          onChange={(e) =>
            setForm({
              ...form,
              assignedClass: e.target.value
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
          type="text"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) =>
            setForm({
              ...form,
              phone: e.target.value
            })
          }
        />

        <button onClick={saveTeacher}>
          {editId
            ? "Update Teacher"
            : "Add Teacher"}
        </button>

      </div>

      <table className="custom-table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Assigned Class</th>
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

              <td>{teacher.assignedClass}</td>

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
                      assignedClass:
                        teacher.assignedClass || "",
                      phone: teacher.phone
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