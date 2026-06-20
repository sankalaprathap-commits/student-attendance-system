const mongoose = require("mongoose");

const TeacherSchema = new mongoose.Schema(
{
  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  subject:{
    type:String,
    required:true
  },
  assignedClass:{
  type:String,
  required:true
},

  phone:{
    type:String,
    required:true
  }
},
{
  timestamps:true
}
);

module.exports = mongoose.model(
  "Teacher",
  TeacherSchema
);
<select
  value={form.assignedClass}
  onChange={(e)=>
    setForm({
      ...form,
      assignedClass:e.target.value
    })
  }
>

<option value="">
 Select Class
</option>

<option value="Class 1">
 Class 1
</option>

<option value="Class 2">
 Class 2
</option>

<option value="Class 3">
 Class 3
</option>

<option value="Class 4">
 Class 4
</option>

<option value="Class 5">
 Class 5
</option>

<option value="Class 6">
 Class 6
</option>

<option value="Class 7">
 Class 7
</option>

<option value="Class 8">
 Class 8
</option>

<option value="Class 9">
 Class 9
</option>

<option value="Class 10">
 Class 10
</option>

</select>