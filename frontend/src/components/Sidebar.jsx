import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaClipboardCheck,
  FaSignOutAlt,
  FaChartBar
} from "react-icons/fa";

import { Link } from "react-router-dom";
import {
 FaUserCircle
}
from "react-icons/fa";
// import Sidebar from "../components/sidebar";

function Sidebar() {

  const role =
    localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (

    <div className="sidebar">

      <h2>AMS</h2>

      {/* Dashboard */}

      <Link to="/dashboard">
        <FaTachometerAlt />
        Dashboard
      </Link>

      {/* Students */}

      {(role === "admin" ||
        role === "teacher") && (

        <Link to="/students">
          <FaUserGraduate />
          Students
        </Link>

      )}

      {/* Teachers */}

      {role === "admin" && (

        <Link to="/teachers">
          <FaChalkboardTeacher />
          Teachers
        </Link>

      )}

      {/* Attendance */}

      {(role === "admin" ||
        role === "teacher") && (

        <Link to="/attendance">
          <FaClipboardCheck />
          Attendance
        </Link>

      )}

      {/* Reports */}

      {role === "admin" && (

        <Link to="/reports">
          <FaChartBar />
          Reports
        </Link>

      )}
      {
 role === "student" && (

 <Link
  to="/my-attendance"
 >
  My Attendance
 </Link>

 )
}
<Link to="/profile">
 <FaUserCircle />
 Profile
</Link>
<Link to="/settings">
 Settings
</Link>
      {/* Logout */}

      <button onClick={logout}>
        <FaSignOutAlt />
        Logout
      </button>

    </div>

  );

}

export default Sidebar;