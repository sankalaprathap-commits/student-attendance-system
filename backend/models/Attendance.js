import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    studentName: {
      type: String,
      required: true,
    },

    rollNumber: {
      type: String,
      required: true,
    },

    branch: {
      type: String,
      required: true,
    },

    section: {
      type: String,
      required: true,
    },

    semester: {
      type: Number,
      required: true,
    },

    subject: {
      type: String,
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Present", "Absent"],
      required: true,
    },

    markedBy: {
      type: String,
      default: "Teacher",
    },
  },
  {
    timestamps: true,
  }
);

/*
  One student can have only ONE attendance
  for the same date + subject + semester.
*/
attendanceSchema.index(
  {
    student: 1,
    date: 1,
    subject: 1,
    semester: 1,
  },
  {
    unique: true,
  }
);

const Attendance = mongoose.model(
  "Attendance",
  attendanceSchema
);

export default Attendance;