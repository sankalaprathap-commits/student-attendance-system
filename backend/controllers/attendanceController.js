const Attendance = require("../models/Attendance");

exports.markAttendance = async (req, res) => {
  try {

    console.log("BODY:", req.body);

    const { studentId, date, status } = req.body;

    if (!studentId || !date || !status) {
      return res.status(400).json({
        message: "studentId, date and status are required"
      });
    }

    const attendance = await Attendance.create({
      studentId,
      date,
      status
    });

    res.status(201).json(attendance);

  } catch (error) {

    console.log("Attendance Error:", error);

    res.status(500).json({
      message: error.message
    });

  }
};

exports.getAttendance = async (req, res) => {
  try {

    const attendance = await Attendance.find()
      .populate("studentId");

    res.json(attendance);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

exports.getStudentAttendance = async (req, res) => {
  try {

    const attendance = await Attendance.find({
      studentId: req.params.studentId
    }).populate("studentId");

    res.json(attendance);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

exports.deleteAttendance = async (req, res) => {
  try {

    await Attendance.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Attendance Deleted Successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};

exports.getAttendancePercentage = async (req, res) => {
  try {

    const studentId = req.params.studentId;

    const total = await Attendance.countDocuments({
      studentId
    });

    const present = await Attendance.countDocuments({
      studentId,
      status: "Present"
    });

    const percentage =
      total === 0
        ? 0
        : ((present / total) * 100).toFixed(2);

    res.json({
      total,
      present,
      percentage
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }
};
exports.classReport =
async (req,res)=>{

 try{

  const className =
  req.params.className;

  const students =
  await Student.find({

   className

  });

  res.json(
   students
  );

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }

};
const Student =
require("../models/Student");

exports.classReport =
async (req,res)=>{

  try{

    const students =
    await Student.find({

      className:
      req.params.className

    });

    res.json(students);

  }catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};