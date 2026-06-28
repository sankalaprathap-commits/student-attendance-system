import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUserPlus,
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserTag
} from "react-icons/fa";

import { registerUser }
from "../services/authService";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({

    name: "",
    email: "",
    password: "",
    role: "student"

  });

  const handleRegister =
  async () => {

    try {

      await registerUser(form);

      alert(
        "Registration Successful"
      );

      navigate("/");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }

  };

  return (

    <div className="modern-register">

      <div className="register-overlay">
        <div className="window-header">
    <span className="dot red"></span>
    <span className="dot yellow"></span>
    <span className="dot green"></span>
</div>

        <div className="register-card">

          <div className="register-header">

            <div className="register-logo">

              <FaUserPlus />

            </div>

            <h1>
              Create Account
            </h1>

            <p>
              Student Attendance
              Management System
            </p>

          </div>

          <div className="input-group">

            <FaUser className="input-icon" />

            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e)=>
                setForm({

                  ...form,

                  name:
                  e.target.value

                })
              }
            />

          </div>

          <div className="input-group">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e)=>
                setForm({

                  ...form,

                  email:
                  e.target.value

                })
              }
            />

          </div>

          <div className="input-group">

            <FaLock className="input-icon" />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e)=>
                setForm({

                  ...form,

                  password:
                  e.target.value

                })
              }
            />

          </div>

          <div className="input-group">

            <FaUserTag className="input-icon" />

            <select

              value={form.role}

              onChange={(e)=>
                setForm({

                  ...form,

                  role:
                  e.target.value

                })
              }
            >

              <option value="student">
                Student
              </option>

              <option value="teacher">
                Teacher
              </option>

            </select>

          </div>

          <button

            className="register-btn"

            onClick={handleRegister}

          >
            Register
          </button>

          <button

            className="back-btn"

            onClick={() =>
              navigate("/")
            }

          >
            Back To Login
          </button>

        </div>

      </div>

    </div>

  );

}

export default Register;