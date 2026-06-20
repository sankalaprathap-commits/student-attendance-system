import axios from "axios";

const API =
"http://localhost:5000/api/students";

const getHeaders = () => ({

  headers: {

    Authorization:
      `Bearer ${localStorage.getItem("token")}`

  }

});

export const getStudents = () =>
  axios.get(API, getHeaders());

export const addStudent = (data) =>
  axios.post(API, data, getHeaders());

export const updateStudent = (
  id,
  data
) =>
  axios.put(
    `${API}/${id}`,
    data,
    getHeaders()
  );

export const deleteStudent = (id) =>
  axios.delete(
    `${API}/${id}`,
    getHeaders()
  );