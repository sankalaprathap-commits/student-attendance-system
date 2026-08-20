import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserPlus,
  FaUser,
  FaEnvelope,
  FaLock,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserShield,
  FaArrowLeft,
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error as the user types
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) {
      errors.name = "Please enter your full name.";
    }
    if (!form.email.trim()) {
      errors.email = "Please enter your email address.";
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(form.email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }
    if (!form.password) {
      errors.password = "Please enter a password.";
    } else if (form.password.length < 6) {
      errors.password = "Password must be at least 6 characters long.";
    }
    if (form.confirmPassword !== form.password) {
      errors.confirmPassword = "Passwords do not match.";
    }
    return errors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    try {
      setLoading(true);

await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
      });

// Success state - clear any stale user data so the login page
      // and dashboard don't show previous user details
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("name");
      localStorage.removeItem("email");
      localStorage.removeItem("className");
      localStorage.removeItem("assignedClass");
      localStorage.removeItem("attendance");

      setError("");
      setSuccess("Account Created Successfully!");
      // Show the success message briefly, then redirect to login
      window.setTimeout(() => navigate("/"), 1800);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page register-page">
      {/* Left Branding Panel */}
      <div className="auth-brand">
        <div className="auth-brand-blob blob-one" />
        <div className="auth-brand-blob blob-two" />

        <div className="auth-brand-inner">
          <div className="auth-logo">
            <FaUserGraduate />
          </div>

          <h1>Join AMS Portal</h1>
          <p className="auth-tagline">
            Create your account and
            <br />
            get started today
          </p>

          <div className="auth-benefits">
            <div className="auth-benefit">
              <FaCheckCircle />
              <span>Track attendance in real time</span>
            </div>
            <div className="auth-benefit">
              <FaCheckCircle />
              <span>Access reports &amp; analytics</span>
            </div>
            <div className="auth-benefit">
              <FaCheckCircle />
              <span>Secure &amp; role-based access</span>
            </div>
            <div className="auth-benefit">
              <FaCheckCircle />
              <span>Works for students &amp; teachers</span>
            </div>
          </div>

          <div className="auth-quote">
            <p>
              "The AMS Portal makes managing student attendance simple, secure
              and efficient for every user."
            </p>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="auth-form-panel">
        <div className="auth-form-card">
          <div className="auth-form-header">
            <h2>Create Account</h2>
            <p>Fill in the details to register</p>
          </div>

{error && <div className="auth-alert auth-alert-error">{error}</div>}
          {success && (
            <div className="auth-alert auth-alert-success">
              <FaCheckCircle /> {success}
            </div>
          )}

          <form onSubmit={handleRegister}>
            <div className={`auth-field ${fieldErrors.name ? "has-error" : ""}`}>
              <label htmlFor="name">Full Name</label>
              <div className="auth-input-wrap">
                <FaUser className="auth-input-icon" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  className={fieldErrors.name ? "input-error" : ""}
                />
              </div>
              {fieldErrors.name && (
                <span className="auth-field-error">{fieldErrors.name}</span>
              )}
            </div>

            <div className={`auth-field ${fieldErrors.email ? "has-error" : ""}`}>
              <label htmlFor="email">Email Address</label>
              <div className="auth-input-wrap">
                <FaEnvelope className="auth-input-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className={fieldErrors.email ? "input-error" : ""}
                />
              </div>
              {fieldErrors.email && (
                <span className="auth-field-error">{fieldErrors.email}</span>
              )}
            </div>

            <div className={`auth-field ${fieldErrors.password ? "has-error" : ""}`}>
              <label htmlFor="password">Password</label>
              <div className="auth-input-wrap">
                <FaLock className="auth-input-icon" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  className={fieldErrors.password ? "input-error" : ""}
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {fieldErrors.password && (
                <span className="auth-field-error">{fieldErrors.password}</span>
              )}
            </div>

            <div className={`auth-field ${fieldErrors.confirmPassword ? "has-error" : ""}`}>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="auth-input-wrap">
                <FaLock className="auth-input-icon" />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  className={fieldErrors.confirmPassword ? "input-error" : ""}
                />
                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {fieldErrors.confirmPassword && (
                <span className="auth-field-error">{fieldErrors.confirmPassword}</span>
              )}
            </div>

            <div className="auth-field">
              <label>I am a</label>
              <div className="auth-role-selector">
                <div
                  className={`auth-role-option ${form.role === "student" ? "active" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, role: "student" }))}
                >
                  <FaUserGraduate />
                  <span>Student</span>
                </div>
<div
                  className={`auth-role-option ${form.role === "teacher" ? "active" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, role: "teacher" }))}
                >
                  <FaChalkboardTeacher />
                  <span>Teacher</span>
                </div>
                <div
                  className={`auth-role-option ${form.role === "admin" ? "active" : ""}`}
                  onClick={() => setForm((prev) => ({ ...prev, role: "admin" }))}
                >
                  <FaUserShield />
                  <span>Admin</span>
                </div>
              </div>
            </div>

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? (
                <span className="auth-loader" />
              ) : (
                <>
                  <FaUserPlus /> Register
                </>
              )}
            </button>
          </form>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <button
            type="button"
            className="auth-secondary-btn"
            onClick={() => navigate("/")}
          >
            <FaArrowLeft /> Back to Login
          </button>

          <p className="auth-switch">
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
