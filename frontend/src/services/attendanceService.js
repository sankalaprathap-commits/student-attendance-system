import api from "./api";

export const getAttendance = () =>
 api.get("/attendance");

export const markAttendance = (data) =>
 api.post("/attendance", data);
export const getStudentAttendance =
(studentId)=>
 api.get(
  `/attendance/student/${studentId}`
 );

export const getAttendancePercentage =
(studentId)=>
 api.get(
  `/attendance/percentage/${studentId}`
 );