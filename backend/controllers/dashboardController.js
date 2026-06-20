const Student = require("../models/Student");
const Attendance = require("../models/Attendance");

exports.getDashboardStats = async (req, res) => {
  try {

    const totalStudents =
      await Student.countDocuments();

    const today = new Date();
    today.setHours(0,0,0,0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const presentToday =
      await Attendance.countDocuments({
        date: {
          $gte: today,
          $lt: tomorrow
        },
        status: "Present"
      });

    const absentToday =
      await Attendance.countDocuments({
        date: {
          $gte: today,
          $lt: tomorrow
        },
        status: "Absent"
      });

    res.json({
      totalStudents,
      presentToday,
      absentToday
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};