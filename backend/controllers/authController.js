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

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email and password"
      });
    }

    // Normalize email to lowercase to prevent case-sensitive duplicates
    const normalizedEmail = String(email).trim().toLowerCase();

    const existingUser =
      await User.findOne({
        email: normalizedEmail
      });

    if (existingUser) {

      return res.status(400).json({
        message: "An account with this email already exists. Please try logging in."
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
        email: normalizedEmail,
        password: hashedPassword,
        role,
         className,

  attendance: 0


      });

    // Send Welcome Email (non-blocking - a mail failure should NOT
    // stop registration or fail the request)
    try {
      await transporter.sendMail({

        from:
          process.env.EMAIL_USER,

        to:
          normalizedEmail,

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
    } catch (mailError) {
      // Log the mail error but do not fail registration
      console.error("Welcome email failed to send:", mailError.message);
    }

    res.status(201).json({

      message:
        "User Registered Successfully",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }

    });

  } catch (error) {

    console.error(error);

    // Handle MongoDB duplicate key error (e.g. race condition on unique email)
    if (error.code === 11000) {
      return res.status(400).json({
        message: "An account with this email already exists. Please try logging in."
      });
    }

    res.status(500).json({

      message:
        "Registration failed. Please try again later."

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

    if (!email || !password) {

      return res.status(400).json({
        message: "Please provide email and password"
      });

    }

// Normalize email to lowercase for consistent matching
    const normalizedEmail = String(email).trim().toLowerCase();

    const user =
      await User.findOne({
        email: normalizedEmail
      });

    if (!user) {

      return res.status(400).json({
        message: "Invalid email or password"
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
      email: user.email,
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

