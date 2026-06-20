import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Students from "../pages/Students";
import Teachers from "../pages/Teachers";
import Attendance from "../pages/Attendance";
import Reports from "../pages/Reports";

import ProtectedRoute from "../components/ProtectedRoute";
import AdminRoute from "../components/AdminRoute";
import Register
from "../pages/Register";
import MyAttendance
from "../pages/MyAttendance";
import Profile
from "../pages/Profile";
import ForgotPassword
from "../pages/ForgotPassword";
import Settings from "../pages/Settings";
import ClassReport
from "../pages/ClassReport";
function AppRoutes() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}

        <Route
          path="/"
          element={<Login />}
        />
        <Route
  path="/login"
  element={<Login />}
/>
        <Route
  path="/forgot-password"
  element={
    <ForgotPassword />
  }
/>
<Route

 path="/class-report/:className"

 element={
  <ProtectedRoute>

   <ClassReport />

  </ProtectedRoute>
 }

/>

        {/* Dashboard */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Students */}

        <Route
          path="/students"
          element={
            <ProtectedRoute>
              <Students />
            </ProtectedRoute>
          }
        />

        {/* Attendance */}

        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <Attendance />
            </ProtectedRoute>
          }
        />
        <Route
 path="/my-attendance"
 element={
  <ProtectedRoute>
   <MyAttendance />
  </ProtectedRoute>
 }
/>
<Route
  path="/class-report/:className"
  element={
    <ProtectedRoute>
      <ClassReport />
    </ProtectedRoute>
  }
/>

        {/* Teachers - Admin Only */}

        <Route
          path="/teachers"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <Teachers />
              </AdminRoute>
            </ProtectedRoute>
          }
        />

        {/* Reports - Admin Only */}

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <Reports />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        <Route
 path="/register"
 element={
  <Register />
 }
/>
<Route
 path="/profile"
 element={
  <ProtectedRoute>
   <Profile />
  </ProtectedRoute>
 }
/>
<Route
 path="/settings"
 element={
  <ProtectedRoute>
   <Settings />
  </ProtectedRoute>
 }
/>

      </Routes>

    </BrowserRouter>

  );

}

export default AppRoutes;