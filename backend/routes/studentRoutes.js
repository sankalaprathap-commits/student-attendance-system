import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

/* ================================
   GET ALL STUDENTS
================================ */

router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({
      createdAt: -1,
    });

    res.status(200).json(students);
  } catch (error) {
    console.error("Get students error:", error);

    res.status(500).json({
      message: "Failed to get students",
    });
  }
});

/* ================================
   ADD STUDENT
================================ */

router.post("/", async (req, res) => {
  try {
    const {
      name,
      rollNo,
      email,
      branch,
      section,
      semester,
    } = req.body;

    if (
      !name ||
      !rollNo ||
      !email ||
      !branch ||
      !section ||
      !semester
    ) {
      return res.status(400).json({
        message: "All student details are required",
      });
    }

    const existingRollNo = await Student.findOne({
      rollNo: rollNo.trim(),
    });

    if (existingRollNo) {
      return res.status(400).json({
        message: "Roll number already exists",
      });
    }

    const existingEmail = await Student.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingEmail) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const student = await Student.create({
      name: name.trim(),
      rollNo: rollNo.trim(),
      email: email.trim().toLowerCase(),
      branch: branch.trim(),
      section: section.trim(),
      semester: semester.trim(),
    });

    res.status(201).json({
      message: "Student added successfully",
      student,
    });
  } catch (error) {
    console.error("Add student error:", error);

    res.status(500).json({
      message: "Failed to add student",
    });
  }
});

/* ================================
   DELETE STUDENT
================================ */

router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(
      req.params.id
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error("Delete student error:", error);

    res.status(500).json({
      message: "Failed to delete student",
    });
  }
});

/* ================================
   UPDATE STUDENT
================================ */

router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    console.error("Update student error:", error);

    res.status(500).json({
      message: "Failed to update student",
    });
  }
});

export default router;