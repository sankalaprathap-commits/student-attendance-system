import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUserGraduate,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaChartBar,
  FaArrowRight,
} from "react-icons/fa";

import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [fieldErrors, setFieldErrors] =
    useState({});


  // =====================================
  // CLEAR OLD LOGIN DATA
  // =====================================

  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("className");
    localStorage.removeItem("assignedClass");
    localStorage.removeItem("attendance");
    localStorage.removeItem("user");
  }, []);


  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmail(value);
    }

    if (name === "password") {
      setPassword(value);
    }

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setError("");
  };


  // =====================================
  // VALIDATION
  // =====================================

  const validate = () => {
    const errors = {};

    if (!email.trim()) {
      errors.email =
        "Please enter your email address.";
    } else {
      const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (
        !emailPattern.test(
          email.trim()
        )
      ) {
        errors.email =
          "Please enter a valid email address.";
      }
    }

    if (!password) {
      errors.password =
        "Please enter your password.";
    }

    return errors;
  };


  // =====================================
  // LOGIN
  // =====================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    const errors = validate();

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    try {
      setLoading(true);

      // Send login request
      const res = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });

      /*
        Backend response:

        {
          message: "Login successful",
          token: "...",
          user: {
            id: "...",
            name: "...",
            email: "..."
          }
        }
      */

      const data = res.data;

      const user = data.user || {
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role,
        className: data.className,
        assignedClass: data.assignedClass,
        attendance: data.attendance,
      };


      // =================================
      // CHECK RESPONSE
      // =================================

      if (!data.token || !user) {
        throw new Error(
          "Invalid server response."
        );
      }


      // =================================
      // SAVE LOGIN DATA
      // =================================

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      localStorage.setItem(
        "name",
        user.name || ""
      );

      localStorage.setItem(
        "email",
        user.email || email.trim()
      );

      localStorage.setItem(
        "role",
        user.role || "student"
      );

      localStorage.setItem(
        "className",
        user.className || ""
      );

      localStorage.setItem(
        "assignedClass",
        user.assignedClass || ""
      );

      localStorage.setItem(
        "attendance",
        user.attendance || ""
      );


      // =================================
      // GO TO DASHBOARD
      // =================================

      navigate("/dashboard");

    } catch (err) {
      console.error(
        "Login Error:",
        err
      );

      setError(
        err.response?.data?.message ||
        err.message ||
        "Invalid email or password. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };


  // =====================================
  // UI
  // =====================================

  return (
    <div className="auth-page login-page">

      {/* =================================
          LEFT BRANDING PANEL
      ================================= */}

      <div className="auth-brand">

        <div className="auth-brand-blob blob-one" />

        <div className="auth-brand-blob blob-two" />


        <div className="auth-brand-inner">

          <div className="auth-logo">
            <FaUserGraduate />
          </div>


          <h1>
            AMS Portal
          </h1>


          <p className="auth-tagline">
            Student Attendance
            <br />
            Management System
          </p>


          {/* FEATURES */}

          <div className="auth-features">

            {/* Attendance */}

            <div className="auth-feature">

              <span className="auth-feature-icon">
                <FaClipboardCheck />
              </span>

              <div>

                <h4>
                  Attendance Tracking
                </h4>

                <p>
                  Mark and monitor daily
                  attendance effortlessly
                </p>

              </div>

            </div>


            {/* Multi Role */}

            <div className="auth-feature">

              <span className="auth-feature-icon">
                <FaChalkboardTeacher />
              </span>

              <div>

                <h4>
                  Multi-Role Access
                </h4>

                <p>
                  Students, Teachers &amp;
                  Admins on one platform
                </p>

              </div>

            </div>


            {/* Reports */}

            <div className="auth-feature">

              <span className="auth-feature-icon">
                <FaChartBar />
              </span>

              <div>

                <h4>
                  Reports &amp; Analytics
                </h4>

                <p>
                  Powerful insights with rich
                  visual dashboards
                </p>

              </div>

            </div>

          </div>


          {/* STATS */}

          <div className="auth-stats">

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

        </div>

      </div>


      {/* =================================
          RIGHT LOGIN PANEL
      ================================= */}

      <div className="auth-form-panel">

        <div className="auth-form-card">


          {/* HEADER */}

          <div className="auth-form-header">

            <h2>
              Welcome Back 👋
            </h2>

            <p>
              Sign in to your account
              to continue
            </p>

          </div>


          {/* ERROR */}

          {error && (
            <div className="auth-alert auth-alert-error">
              {error}
            </div>
          )}


          {/* LOGIN FORM */}

          <form onSubmit={handleLogin}>


            {/* EMAIL */}

            <div
              className={`auth-field ${
                fieldErrors.email
                  ? "has-error"
                  : ""
              }`}
            >

              <label htmlFor="email">
                Email Address
              </label>


              <div className="auth-input-wrap">

                <FaEnvelope
                  className="auth-input-icon"
                />


                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={handleChange}
                  autoComplete="email"
                  className={
                    fieldErrors.email
                      ? "input-error"
                      : ""
                  }
                />

              </div>


              {fieldErrors.email && (
                <span className="auth-field-error">
                  {fieldErrors.email}
                </span>
              )}

            </div>


            {/* PASSWORD */}

            <div
              className={`auth-field ${
                fieldErrors.password
                  ? "has-error"
                  : ""
              }`}
            >

              <label htmlFor="password">
                Password
              </label>


              <div className="auth-input-wrap">

                <FaLock
                  className="auth-input-icon"
                />


                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter your password"
                  value={password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  className={
                    fieldErrors.password
                      ? "input-error"
                      : ""
                  }
                />


                {/* SHOW / HIDE */}

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >

                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}

                </button>

              </div>


              {fieldErrors.password && (
                <span className="auth-field-error">
                  {fieldErrors.password}
                </span>
              )}

            </div>


            {/* OPTIONS */}

            <div className="auth-options">

              <label className="auth-checkbox">

                <input
                  type="checkbox"
                />

                <span>
                  Remember me
                </span>

              </label>


              <span
                className="auth-forgot-link"
                onClick={() =>
                  navigate(
                    "/forgot-password"
                  )
                }
              >
                Forgot Password?
              </span>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >

              {loading ? (

                <span className="auth-loader" />

              ) : (

                <>
                  Login
                  <FaArrowRight />
                </>

              )}

            </button>

          </form>


          {/* DIVIDER */}

          <div className="auth-divider">
            <span>or</span>
          </div>


          {/* REGISTER */}

          <button
            type="button"
            className="auth-secondary-btn"
            onClick={() =>
              navigate("/register")
            }
          >
            Create Account
          </button>


          {/* SWITCH */}

          <p className="auth-switch">

            Don't have an account?{" "}

            <span
              onClick={() =>
                navigate("/register")
              }
            >
              Sign up
            </span>

          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;