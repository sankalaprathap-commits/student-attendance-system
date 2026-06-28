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
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("className", res.data.className);
      localStorage.setItem("assignedClass", res.data.assignedClass);
      localStorage.setItem("attendance", res.data.attendance);

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <div className="login-container">
      <div className="login-card">

        <div className="logo-section">
          <div className="stats">

  <div>
    <h3>2500+</h3>
    <span>Students</span>
  </div>

  <div>
    <h3>120+</h3>
    <span>Faculty</span>
  </div>

  <div>
    <h3>98%</h3>
    <span>Attendance</span>
  </div>

</div>

          <div className="logo-circle">
            <FaUserGraduate />
          </div>

          <h1>AMS Portal</h1>

          <p>
            Student Attendance
            Management System
          </p>
        </div>
        <div className="features">

  <h3>System Features</h3>

  <p>✓ Student Management</p>

  <p>✓ Attendance Tracking</p>

  <p>✓ Faculty Dashboard</p>

  <p>✓ Reports & Analytics</p>

</div>

        <div className="input-group">
          <FaEnvelope className="input-icon" />

          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <FaLock className="input-icon" />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleLogin()
            }
          />
        </div>

        <div className="options">
          <label>
            <input type="checkbox" />
            Remember Me
          </label>

          <span
            className="forgot-link"
            onClick={() =>
              navigate("/forgot-password")
            }
          >
            Forgot Password?
          </span>
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging In..." : "Login"}
        </button>

        <button
          className="register-btn"
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Login;