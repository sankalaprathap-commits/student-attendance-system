import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./styles/app.scss";
import "./styles/sidebar.scss";
import "./styles/navbar.scss";
import "./styles/dashboard.scss";
import "./styles/table.scss";
import "./styles/login.scss";
import "./styles/register.scss";
import "./pages/students.scss";
import "./styles/attendance.scss";
import "./styles/reports.scss";
import "./styles/profile.scss";
import "./styles/settings.scss";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
