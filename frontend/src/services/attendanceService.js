import axios from "axios";

const API_URL = "/api/attendance";


export const getAttendance = (params) => {
  return axios.get(API_URL, {
    params,
  });
};


export const getStudentAttendance = (studentId) => {
  return axios.get(API_URL, {
    params: {
      student: studentId,
    },
  });
};


export const getAttendancePercentage = async (studentId) => {
  const response = await getStudentAttendance(studentId);
  const records = response.data;
  const presentCount = records.filter(
    (record) => record.status === "Present"
  ).length;
  const percentage = records.length === 0
    ? 0
    : Math.round((presentCount / records.length) * 100);

  return {
    data: {
      percentage,
    },
  };
};


export const saveAttendance = (data) => {
  return axios.post(API_URL, data);
};


export const saveBulkAttendance = (attendance) => {
  return axios.post(`${API_URL}/bulk`, {
    attendance,
  });
};