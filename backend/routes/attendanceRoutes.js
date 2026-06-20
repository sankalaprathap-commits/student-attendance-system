const express = require("express");

const router = express.Router();

const {
  markAttendance,
  getAttendance,
  getStudentAttendance,
  deleteAttendance,
  getAttendancePercentage,
  classReport
} = require("../controllers/attendanceController");

router.post(
  "/",
  markAttendance
);

router.get(
  "/",
  getAttendance
);

router.get(
  "/student/:studentId",
  getStudentAttendance
);

router.get(
  "/percentage/:studentId",
  getAttendancePercentage
);

router.get(
  "/class/:className",
  classReport
);

router.delete(
  "/:id",
  deleteAttendance
);

module.exports = router;