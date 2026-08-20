import express from "express";
import Attendance from "../models/Attendance.js";

const router = express.Router();

/*
========================================
GET ATTENDANCE
========================================
*/

router.get("/", async (req, res) => {
  try {
    const {
      branch,
      section,
      semester,
      subject,
      date,
      student,
    } = req.query;

    const filter = {};

    if (branch) filter.branch = branch;
    if (section) filter.section = section;
    if (semester) filter.semester = Number(semester);
    if (subject) filter.subject = subject;
    if (date) filter.date = date;
    if (student) filter.student = student;

    const attendance = await Attendance.find(filter)
      .populate("student")
      .sort({ rollNumber: 1 });

    res.json(attendance);
  } catch (error) {
    console.error("Get attendance error:", error);

    res.status(500).json({
      message: "Failed to get attendance",
    });
  }
});


/*
========================================
SAVE / UPDATE ATTENDANCE
========================================
*/

router.post("/", async (req, res) => {
  try {
    const {
      student,
      studentName,
      rollNumber,
      branch,
      section,
      semester,
      subject,
      date,
      status,
    } = req.body;

    if (
      !student ||
      !studentName ||
      !rollNumber ||
      !branch ||
      !section ||
      !semester ||
      !subject ||
      !date ||
      !status
    ) {
      return res.status(400).json({
        message: "All attendance fields are required",
      });
    }

    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({
        message: "Invalid attendance status",
      });
    }

    /*
      updateOne + upsert means:

      If attendance exists → UPDATE it
      If attendance doesn't exist → CREATE it
    */

    const attendance = await Attendance.findOneAndUpdate(
      {
        student,
        date,
        subject,
        semester,
      },
      {
        student,
        studentName,
        rollNumber,
        branch,
        section,
        semester,
        subject,
        date,
        status,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "Attendance saved successfully",
      attendance,
    });
  } catch (error) {
    console.error("Save attendance error:", error);

    res.status(500).json({
      message: "Failed to save attendance",
      error: error.message,
    });
  }
});


/*
========================================
SAVE MULTIPLE STUDENTS
========================================
*/

router.post("/bulk", async (req, res) => {
  try {
    const { attendance } = req.body;

    if (!Array.isArray(attendance) || attendance.length === 0) {
      return res.status(400).json({
        message: "Attendance data is required",
      });
    }

    const operations = attendance.map((item) => ({
      updateOne: {
        filter: {
          student: item.student,
          date: item.date,
          subject: item.subject,
          semester: item.semester,
        },

        update: {
          $set: {
            student: item.student,
            studentName: item.studentName,
            rollNumber: item.rollNumber,
            branch: item.branch,
            section: item.section,
            semester: item.semester,
            subject: item.subject,
            date: item.date,
            status: item.status,
          },
        },

        upsert: true,
      },
    }));

    await Attendance.bulkWrite(operations);

    res.json({
      message: "Attendance saved successfully",
      count: attendance.length,
    });
  } catch (error) {
    console.error("Bulk attendance error:", error);

    res.status(500).json({
      message: "Failed to save attendance",
      error: error.message,
    });
  }
});

export default router;