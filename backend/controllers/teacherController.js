const Teacher = require("../models/Teacher");

exports.addTeacher = async(req,res)=>{
 try{

  const teacher =
  await Teacher.create(req.body);

  res.status(201).json(teacher);

 }catch(error){

  console.log(error);

  res.status(500).json({
   message:error.message
  });

 }
};

exports.getTeachers = async(req,res)=>{
 try{

  const teachers =
  await Teacher.find();

  res.json(teachers);

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }
};

exports.getTeacherById = async(req,res)=>{
 try{

  const teacher =
  await Teacher.findById(
   req.params.id
  );

  res.json(teacher);

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }
};

exports.updateTeacher = async(req,res)=>{
 try{

  const teacher =
  await Teacher.findByIdAndUpdate(
   req.params.id,
   req.body,
   {new:true}
  );

  res.json(teacher);

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }
};

exports.deleteTeacher = async(req,res)=>{
 try{

  await Teacher.findByIdAndDelete(
   req.params.id
  );

  res.json({
   message:"Teacher Deleted Successfully"
  });

 }catch(error){

  res.status(500).json({
   message:error.message
  });

 }
};