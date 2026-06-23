const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const transporter = require("../config/mail");

/*
====================================
REGISTER
====================================
*/

exports.register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      
      role,
       className
    } = req.body;

    const existingUser =
      await User.findOne({
        email
      });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists"
      });

    }

    // Hash Password

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    // Create User

    const user =
      await User.create({

        name,
        email,
        password: hashedPassword,
        role,
         className,

  attendance: 0


      });

    // Send Welcome Email

    await transporter.sendMail({

      from:
        process.env.EMAIL_USER,

      to:
        email,

      subject:
        "Welcome To Student Attendance System",

      html: `

        <h2>
          Welcome ${name}
        </h2>

        <p>
          Your account has been created successfully.
        </p>

        <p>
          Role: ${role}
        </p>

        <p>
          Thank you for registering.
        </p>

      `

    });

    res.status(201).json({

      message:
        "User Registered Successfully",

      user

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        error.message

    });

  }

};

/*
====================================
LOGIN
====================================
*/

exports.login = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    console.log("EMAIL:", email);

    const user =
      await User.findOne({
        email
      });

    console.log("USER:", user);
      
    if (!user) {

      return res.status(400).json({
        message: "User not found"
      });

    }

    const isMatch =
  await bcrypt.compare(
    password,
    user.password
  );

console.log(
  "PASSWORD MATCH:",
  isMatch
);
      

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid Password"
      });

    }

    const token = jwt.sign(

      {
        id: user._id,
        role: user.role
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d"
      }

    );
    const verificationToken =
jwt.sign(

  {
    id: user._id
  },

  process.env.JWT_SECRET,

  {
    expiresIn: "1d"
  }

);
const verificationLink =

`http://localhost:5173/verify-account/${verificationToken}`;

    res.json({

      token,
      id: user._id,
      role: user.role,
      name: user.name,
       assignedClass:
  user.assignedClass,

      className: user.className,
  attendance: user.attendance


    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        error.message

    });

  }

};

