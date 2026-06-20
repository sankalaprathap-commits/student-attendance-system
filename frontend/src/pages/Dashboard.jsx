import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  FaUserGraduate,
  FaCheckCircle,
  FaTimesCircle
} from "react-icons/fa";

import { getDashboardStats }
from "../services/dashboardService";

import AttendancePieChart
from "../components/charts/AttendancePieChart";
import AttendanceBarChart
from "../components/charts/AttendanceBarChart";

function Dashboard() {

  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    absentToday: 0
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {

    try {

      const res =
        await getDashboardStats();

      setStats(res.data);

    } catch (error) {

      console.error(
        "Dashboard Error:",
        error
      );

    }

  };

  return (
    <>
      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="dashboard-content">

          <h1>Dashboard</h1>

          <div className="welcome-banner">

  <div>

    <h2>
      Welcome Back,
      {localStorage.getItem("name")} 👋
    </h2>

    <p>
      Here's what's happening in your
      attendance system today.
    </p>

  </div>

</div>

<div className="dashboard-stats">

  <div className="modern-card students-card">

    <div className="card-icon">
      <FaUserGraduate />
    </div>

    <div>

      <h4>Total Students</h4>

      <h1>
        {stats.totalStudents}
      </h1>

    </div>

  </div>

  <div className="modern-card present-card">

    <div className="card-icon">
      <FaCheckCircle />
    </div>

    <div>

      <h4>Present Today</h4>

      <h1>
        {stats.presentToday}
      </h1>

    </div>

  </div>

  <div className="modern-card absent-card">

    <div className="card-icon">
      <FaTimesCircle />
    </div>

    <div>

      <h4>Absent Today</h4>

      <h1>
        {stats.absentToday}
      </h1>

    </div>

  </div>

</div>
          <div
            style={{
              width: "400px",
              marginTop: "40px"
            }}
          >
            <h2>
              Attendance Overview
            </h2>

            <AttendancePieChart
              present={
                stats.presentToday
              }
              absent={
                stats.absentToday
              }
            />
            <div
  style={{
    width: "600px",
    marginTop: "40px"
  }}
>

  <h2>
    Attendance Analytics
  </h2>

  <AttendanceBarChart

    present={
      stats.presentToday || 0
    }

    absent={
      stats.absentToday || 0
    }

  />

</div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Dashboard;