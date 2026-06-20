const Student = require("../models/Student");

/*
========================
GET ALL STUDENTS
========================
*/
exports.getStudents = async (req, res) => {
  try {

    const students = await Student.find();

    res.json(students);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

/*
========================
ADD STUDENT
========================
*/
exports.addStudent = async (req, res) => {

  try {

    const student =
      await Student.create(req.body);

    res.status(201).json(student);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

};

/*
========================
GET STUDENT BY ID
========================
*/
exports.getStudentById = async (req, res) => {

  try {

    const student =
      await Student.findById(req.params.id);

    res.json(student);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/*
========================
UPDATE STUDENT
========================
*/
exports.updateStudent = async (req, res) => {

  try {

    const student =
      await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(student);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

/*
========================
DELETE STUDENT
========================
*/
exports.deleteStudent = async (req, res) => {

  try {

    await Student.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Student Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};