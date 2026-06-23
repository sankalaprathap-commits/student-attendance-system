import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserGraduate,
  FaEnvelope,
  FaLock
} from "react-icons/fa";

import { loginUser } from "../services/authService";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const res = await loginUser({
        email,
        password
      });

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      localStorage.setItem(
        "name",
        res.data.name
      );
      localStorage.setItem(
  "className",
  res.data.className
);
      localStorage.setItem(
 "assignedClass",
 res.data.assignedClass
);
      

localStorage.setItem(
  "attendance",
  res.data.attendance
);

      navigate("/dashboard");

    } catch (error) {

      alert("Invalid Email or Password");

    }

  };

  return (

    <div className="modern-login">

      <div className="overlay">

        <div className="login-card-modern">

          <div className="logo-section">

            <div className="logo-circle">
              <FaUserGraduate />
            </div>

            <h1>
              AMS Portal
            </h1>

            <p>
              Student Attendance
              Management System
            </p>

          </div>

          <div className="input-group">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=>
                setEmail(e.target.value)
              }
            />

          </div>

          <div className="input-group">

            <FaLock className="input-icon" />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>
                setPassword(e.target.value)
              }
            />

          </div>

          <div className="options">

            <label>

              <input type="checkbox" />

              Remember Me

            </label>

            <span
              onClick={() =>
                navigate(
                  "/forgot-password"
                )
              }
            >
              Forgot Password?
            </span>

          </div>

          <button
            className="login-btn-modern"
            onClick={handleLogin}
          >
            Login
          </button>

          <button
            className="register-btn-modern"
            onClick={() =>
              navigate("/register")
            }
          >
            Create Account
          </button>

        </div>

      </div>

    </div>

  );

}

export default Login;