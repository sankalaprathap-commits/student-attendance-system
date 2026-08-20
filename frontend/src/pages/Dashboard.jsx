import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaUserGraduate,
  FaCheckCircle,
  FaTimesCircle,
  FaCalendarAlt,
  FaClipboardList,
  FaArrowRight,
} from "react-icons/fa";

import { getDashboardStats } from "../services/dashboardService";

import AttendancePieChart from "../components/charts/AttendancePieChart";
import AttendanceBarChart from "../components/charts/AttendanceBarChart";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    absentToday: 0,
  });
const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const todaysDate = now.toLocaleDateString("en-US", options);

  const studentName = localStorage.getItem("name") || "there";
  const attendanceRate =
    (stats.presentToday + stats.absentToday) > 0
      ? Math.round(
          (stats.presentToday / (stats.presentToday + stats.absentToday)) * 100
        )
      : 0;

  const statCards = [
    {
      label: "Total Students",
      value: stats.totalStudents,
      trend: "Overall registered",
      icon: <FaUserGraduate />,
      className: "students-card",
    },
    {
      label: "Present Today",
      value: stats.presentToday,
      trend: "Marked present",
      icon: <FaCheckCircle />,
      className: "present-card",
    },
    {
      label: "Absent Today",
      value: stats.absentToday,
      trend: "Marked absent",
      icon: <FaTimesCircle />,
      className: "absent-card",
    },
  ];

  return (
    <>
      <Sidebar />
      <div className="dashboard">
        <Navbar />

        <div className="dashboard-content">
          {/* Header */}
          <div className="dash-header">
            <div>
              <h1>Dashboard</h1>
              <p className="dash-subtitle">
                Monitor attendance activity at a glance
              </p>
            </div>
            <div className="dash-date">
              <FaCalendarAlt />
              <span>{todaysDate}</span>
            </div>
          </div>

          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div className="welcome-banner-inner">
              <div>
                <h2>Welcome Back, {studentName} 👋</h2>
                <p>
                  Here's what's happening in your attendance system today.
                </p>
              </div>
              <div className="welcome-rate">
                <span className="welcome-rate-label">Today's Attendance</span>
                <span className="welcome-rate-value">{attendanceRate}%</span>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="dashboard-stats">
            {statCards.map((card) => (
              <div
                key={card.label}
                className={`modern-card ${card.className}`}
              >
                <div className="card-icon">{card.icon}</div>
                <div className="card-info">
                  <h4>{card.label}</h4>
                  {loading ? (
                    <div className="card-skeleton" />
                  ) : (
                    <h1>{card.value}</h1>
                  )}
                  <span className="card-trend">{card.trend}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="charts-grid">
            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <h3>Attendance Overview</h3>
                  <p>Distribution of today's attendance</p>
                </div>
                <span className="chart-badge">Today</span>
              </div>
              <div className="chart-body">
                <AttendancePieChart
                  present={stats.presentToday}
                  absent={stats.absentToday}
                />
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <h3>Attendance Analytics</h3>
                  <p>Present vs absent comparison</p>
                </div>
                <span className="chart-badge chart-badge-alt">Stats</span>
              </div>
              <div className="chart-body">
                <AttendanceBarChart
                  present={stats.presentToday || 0}
                  absent={stats.absentToday || 0}
                />
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <div className="quick-actions-header">
              <FaClipboardList />
              <h3>Quick Actions</h3>
            </div>
            <div className="quick-links">
              <Link to="/attendance" className="quick-link">
                <span>Mark Attendance</span>
                <FaArrowRight />
              </Link>
              <Link to="/students" className="quick-link">
                <span>Manage Students</span>
                <FaArrowRight />
              </Link>
              <Link to="/reports" className="quick-link">
                <span>View Reports</span>
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
