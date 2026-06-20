const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const roleMiddleware =
require("../middleware/roleMiddleware");

const {
  getStudents,
  addStudent,
  getStudentById,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

/*
  Admin + Teacher
*/
router.get(
  "/",
  authMiddleware,
  roleMiddleware(
    "admin",
    "teacher"
  ),
  getStudents
);

/*
  Admin + Teacher
*/
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware(
    "admin",
    "teacher"
  ),
  getStudentById
);

/*
  Admin Only
*/
router.post(
  "/",
  authMiddleware,
  roleMiddleware(
    "admin"
  ),
  addStudent
);

/*
  Admin Only
*/
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware(
    "admin"
  ),
  updateStudent
);

/*
  Admin Only
*/
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware(
    "admin"
  ),
  deleteStudent
);

module.exports = router;