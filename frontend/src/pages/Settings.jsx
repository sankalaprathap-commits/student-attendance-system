import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaUserCog,
  FaLock,
  FaBell,
  FaMoon,
  FaSignOutAlt
} from "react-icons/fa";

function Settings() {

  const [emailNotifications,
    setEmailNotifications] =
    useState(true);

  const [attendanceAlerts,
    setAttendanceAlerts] =
    useState(true);

  const [darkMode,
    setDarkMode] =
    useState(false);

  const logout = () => {

    localStorage.clear();

    window.location.href = "/";

  };

  return (

    <>
      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="dashboard-content">

          <div className="settings-container">

            <div className="settings-header">

              <h1>
                Settings
              </h1>

              <p>
                Manage your account
                preferences and system
                settings.
              </p>

            </div>

            {/* Profile Settings */}

            <div className="settings-card">

              <h3>

                <FaUserCog />

                Profile Settings

              </h3>

              <input
                type="text"
                value={
                  localStorage.getItem(
                    "name"
                  ) || ""
                }
                readOnly
              />

              <input
                type="email"
                value={
                  localStorage.getItem(
                    "email"
                  ) || ""
                }
                readOnly
              />

            </div>

            {/* Password Settings */}

            <div className="settings-card">

              <h3>

                <FaLock />

                Change Password

              </h3>

              <input
                type="password"
                placeholder="Current Password"
              />

              <input
                type="password"
                placeholder="New Password"
              />

              <button
                className="save-btn"
              >
                Update Password
              </button>

            </div>

            {/* Notification Settings */}

            <div className="settings-card">

              <h3>

                <FaBell />

                Notifications

              </h3>

              <div className="setting-row">

                <span>
                  Email Notifications
                </span>

                <input
                  type="checkbox"
                  checked={
                    emailNotifications
                  }
                  onChange={() =>
                    setEmailNotifications(
                      !emailNotifications
                    )
                  }
                />

              </div>

              <div className="setting-row">

                <span>
                  Attendance Alerts
                </span>

                <input
                  type="checkbox"
                  checked={
                    attendanceAlerts
                  }
                  onChange={() =>
                    setAttendanceAlerts(
                      !attendanceAlerts
                    )
                  }
                />

              </div>

            </div>

            {/* Theme Settings */}

            <div className="settings-card">

              <h3>

                <FaMoon />

                Appearance

              </h3>

              <div className="setting-row">

                <span>
                  Dark Mode
                </span>

                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={() =>
                    setDarkMode(
                      !darkMode
                    )
                  }
                />

              </div>

            </div>

            {/* Logout */}

            <div className="settings-card">

              <button
                className="logout-btn"
                onClick={logout}
              >

                <FaSignOutAlt />

                Logout

              </button>

            </div>

          </div>

        </div>

      </div>

    </>

  );

}

export default Settings;