# 🎓 STUDENT ATTENDANCE MANAGEMENT SYSTEM (SAMS)
## Complete Project Report, Architecture Specification & Viva Defense Guide

---

## 1. Executive Summary & Project Title

* **Project Title**: Student Attendance Management System (SAMS)
* **Tagline**: A modern, role-based academic attendance tracking and analytics platform.
* **Technology Stack**: React 18, Vite, SCSS, Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs.
* **Target Audience**: Universities, Engineering Colleges, Academic Departments (HODs, Faculty, Students).

### Abstract
The **Student Attendance Management System (SAMS)** digitizes the manual attendance tracking process across multi-branch, multi-semester academic institutions. It provides role-based access control (Admin, Teacher, Student), automated attendance percentage calculation, fast batch attendance recording, and multidimensional analytics with report generation.

---

## 2. Problem Statement & Motivation

### Existing Traditional Systems
* **Time Inefficiency**: Physical roll calls take 10–15 minutes per lecture period.
* **Vulnerability & Wear**: Paper registers are prone to damage, loss, and unauthorized alterations.
* **Calculation Inaccuracies**: Manual percentage computation for exams and eligibility is error-prone.
* **Lack of Real-time Visibility**: Students cannot track shortages before condonation or semester-end hall-ticket withholding.
* **Fragmented Class Taxonomy**: Managing 10 sections (A–J) across 8 semesters and multiple branches (CSE, ECE, IT, etc.) in spreadsheets leads to duplicate records.

### Proposed SAMS Solution
SAMS replaces paper registers with a centralized, cloud-backed digital management ecosystem:
* **Batch Digital Roll Call**: Teachers mark entire classes in under 30 seconds with toggle controls.
* **Automated Aggregation**: Real-time attendance percentage computation using MongoDB aggregation pipelines.
* **Role-Based Portals**: Dedicated, isolated interfaces for Administrators, Faculty, and Students.
* **Comprehensive Filter Matrix**: Instant reports grouped by Branch, Semester, Section, Subject, Date range, and Student Roll Number.

---

## 3. System Objectives & Scope

1. **Digital Attendance Automation**: Eliminate physical registers with persistent digital records.
2. **Standardized Academic Taxonomy**:
   * **Branches**: CSE, ECE, IT, MECH, CIVIL, AI&DS, etc.
   * **Semesters**: Semester 1 through Semester 8.
   * **Sections**: Section A through Section J (10 Sections).
3. **Student & Faculty Management**: Comprehensive CRUD operations for student roll numbers and faculty class assignments.
4. **Attendance Analytics & Reporting**:
   * Calculation: $\text{Attendance \%} = (\text{Classes Attended} / \text{Total Classes Conducted}) \times 100$
   * Automatic alert thresholds for students falling below mandatory minimums (e.g. 75%).
5. **Secure Authentication & RBAC**: JWT-based stateless sessions with bcrypt password hashing and privilege isolation.

---

## 4. Overall System Architecture & Data Flow

```
                               ┌──────────────────────────┐
                               │   CLIENT / WEB BROWSER   │
                               │  React 18 + Vite + SCSS  │
                               └────────────┬─────────────┘
                                            │
                             HTTP / JSON Request (Axios)
                             Headers: Authorization (JWT)
                                            │
                                            ▼
                               ┌──────────────────────────┐
                               │    EXPRESS REST API      │
                               │  Node.js Backend Server  │
                               ├──────────────────────────┤
                               │  • authMiddleware (JWT)  │
                               │  • roleMiddleware (RBAC) │
                               │  • Controllers           │
                               └────────────┬─────────────┘
                                            │
                                Mongoose ODM / Queries
                                            │
                                            ▼
                               ┌──────────────────────────┐
                               │     MONGODB DATABASE     │
                               │ student-attendance-system│
                               ├──────────────────────────┤
                               │ • users     • students   │
                               │ • teachers  • attendances│
                               └──────────────────────────┘
```

---

## 5. Role-Based Access Control (RBAC) Matrix

```
                        ┌──────────────────────────────┐
                        │        AUTHENTICATION        │
                        │       POST /api/auth/login   │
                        └──────────────┬───────────────┘
                                       │
                    ┌──────────────────┼──────────────────┐
                    ▼                  ▼                  ▼
             [ ADMIN ROLE ]     [ TEACHER ROLE ]   [ STUDENT ROLE ]
                    │                  │                  │
           ┌────────┴────────┐         │         ┌────────┴────────┐
           ▼                 ▼         ▼         ▼                 ▼
     Full Student       Manage    Mark Attendance   View Self       View Profile
     & Faculty CRUD   Academics   & View Class Rep  Attendance %    & History
```

| Capabilities | Admin (`admin`) | Teacher (`teacher`) | Student (`student`) |
| :--- | :---: | :---: | :---: |
| **User Registration** | Manage all users | Created by Admin | Self Public Register |
| **Manage Students (CRUD)** | ✅ Full Access | 👁️ View Assigned | ❌ Denied |
| **Manage Teachers & Subjects** | ✅ Full Access | ❌ Denied | ❌ Denied |
| **Mark Class Attendance** | ✅ Override | ✅ Mark / Edit | ❌ Denied |
| **Generate Class Reports** | ✅ All Branches | ✅ Assigned Classes | ❌ Denied |
| **View Personal Attendance %** | ✅ All | ✅ Assigned Classes | 👁️ Self Attendance |
| **Profile & Password Reset** | ✅ Full Access | ✅ Self Profile | ✅ Self Profile |

---

## 6. Database Schema & Data Dictionary

### Collection 1: `users`
Represents login credentials and system-wide roles.

| Field | Type | Modifiers | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key, Auto | Unique User ID |
| `name` | `String` | Required, Trimmed | Full Name of user |
| `email` | `String` | Required, Unique, Lowercase | Login Email ID |
| `password` | `String` | Required | Hashed password (`bcryptjs`, 10 salt rounds) |
| `role` | `String` | Enum: `["student", "teacher", "admin"]`, Default: `"student"` | Access Role |
| `className` | `String` | Optional, Default: `""` | Student class designation (e.g. `CSE-5A`) |
| `assignedClass`| `String`| Optional, Default: `""` | Teacher's assigned class/subject |
| `createdAt` | `Date` | Timestamp, Auto | Record creation timestamp |

### Collection 2: `students`
Maintains individual student demographic and academic records.

| Field | Type | Modifiers | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key, Auto | Unique Student Document ID |
| `name` | `String` | Required, Trimmed | Full Name |
| `email` | `String` | Required, Trimmed | Contact Email |
| `rollNumber` | `String` | Trimmed, Optional | College Roll / Registration Number |
| `branch` | `String` | Required | Department (e.g., `CSE`, `ECE`, `IT`) |
| `semester` | `String` | Required | Current Semester (`1` through `8`) |
| `section` | `String` | Required | Section (`A` through `J`) |
| `createdAt` | `Date` | Timestamp, Auto | Creation date |

### Collection 3: `teachers`
Maintains faculty profiles and department assignments.

| Field | Type | Modifiers | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key, Auto | Unique Teacher ID |
| `name` | `String` | Required | Faculty Name |
| `email` | `String` | Required, Unique | Official Email |
| `subject` | `String` | Required | Taught Subject / Course |
| `assignedClass`| `String` | Required | Department / Section assignment |
| `phone` | `String` | Required | Contact Number |
| `createdAt` | `Date` | Timestamp, Auto | Creation timestamp |

### Collection 4: `attendances`
Stores attendance records per student per lecture session.

| Field | Type | Modifiers | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `ObjectId` | Primary Key, Auto | Unique Attendance Record ID |
| `studentId` | `ObjectId` | Ref: `Student`, Required | Linked Student FK |
| `teacherId` | `ObjectId` | Ref: `Teacher`, Optional | Faculty who recorded attendance |
| `subject` | `String` | Optional | Subject Name |
| `date` | `Date` | Required | Date & Time of session |
| `status` | `String` | Enum: `["Present", "Absent"]`, Required | Student presence status |
| `branch` | `String` | Optional | Student Branch |
| `semester` | `String` | Optional | Student Semester |
| `section` | `String` | Optional | Student Section |

---

## 7. REST API Specifications

### Authentication Routes (`/api/auth`)
* `POST /api/auth/register`: Public registration (defaults to role `student`).
* `POST /api/auth/login`: Verifies credentials, returns signed JWT token and user profile object.

### Student Management Routes (`/api/students`)
* `GET /api/students`: Fetch all registered students (sorted by newest).
* `POST /api/students`: Create a new student record (`name, email, rollNumber, branch, semester, section`).
* `PUT /api/students/:id`: Update existing student details.
* `DELETE /api/students/:id`: Remove student record.

### Teacher Routes (`/api/teachers`)
* `GET /api/teachers`: Retrieve list of all faculty members.
* `POST /api/teachers`: Add a new teacher profile.
* `GET /api/teachers/:id`: Get single teacher details.
* `PUT /api/teachers/:id`: Update teacher profile.
* `DELETE /api/teachers/:id`: Delete teacher profile.

### Attendance Routes (`/api/attendance`)
* `POST /api/attendance`: Record/batch-mark attendance for students.
* `GET /api/attendance`: Retrieve raw attendance entries.
* `GET /api/attendance/student/:studentId`: Query student's historical attendance records.
* `GET /api/attendance/percentage/:studentId`: Computes live aggregate percentage.
* `GET /api/attendance/class/:className`: Generate summary report for a specific class.
* `DELETE /api/attendance/:id`: Remove an attendance record.

### Dashboard Analytics Routes (`/api/dashboard`)
* `GET /api/dashboard`: Aggregates total students, total present today, and total absent today.

---

## 8. Frontend Module Breakdown (React + Vite + SCSS)

* **`Login.jsx` & `Register.jsx`**: Responsive split-screen UI with glassmorphism card styling, instant client-side validation, and role-based redirect post-authentication.
* **`Dashboard.jsx`**: Real-time KPI stat cards (Total Students, Present Today, Absent Today, Overall Attendance Rate) with analytical charts.
* **`Students.jsx`**: Searchable & filterable student directory with modal dialogs for Adding, Editing, and Deleting student profiles across 8 Semesters and Sections A–J.
* **`Teachers.jsx`**: Administrative faculty manager for assigning teachers to subjects and class batches.
* **`Attendance.jsx`**: Interactive attendance marking console where teachers select Branch, Semester, Section, Subject, and Date to quickly toggle student presence.
* **`Reports.jsx` / `ClassReport.jsx` / `MyAttendance.jsx`**: Exportable attendance matrices, monthly trend analysis, and individual student progress meters.
* **`ProtectedRoute.jsx` & `AdminRoute.jsx`**: Higher-Order route wrappers checking authentication state and RBAC permissions before granting route entry.

---

## 9. Top Viva Voce Questions & Model Answers

### Q1: What is the core architecture of this project?
> **Answer**: SAMS follows a 3-tier MERN architecture:
> 1. **Presentation Tier**: React 18 + Vite using SCSS for modular styling and Axios with interceptors for API communication.
> 2. **Application Tier**: Node.js and Express.js REST API with modular controllers, JWT authentication, and RBAC middleware.
> 3. **Data Tier**: MongoDB cloud/local database managed via Mongoose ODM schemas.

### Q2: Why did you choose JWT over server-side session cookies?
> **Answer**: JWT (JSON Web Tokens) provides stateless authentication. The server does not maintain session state in memory or Redis. Each token carries cryptographically signed payload claims (`id`, `email`, `role`) that can be verified in microseconds by middleware on any server instance.

### Q3: How is password security maintained in your database?
> **Answer**: Passwords are never stored in plaintext. We utilize `bcryptjs` with 10 salt rounds to generate a one-way cryptographically secure hash before persisting user records to MongoDB. During login, `bcrypt.compare()` verifies the candidate password against the hash.

### Q4: How is privilege escalation prevented during registration?
> **Answer**: Public registration via `/api/auth/register` hardcodes the created account role to `student`. Admin and Teacher credentials can only be created by an authenticated Administrator via protected endpoints.

### Q5: How is attendance percentage computed?
> **Answer**: We query the `attendances` collection by `studentId`:
> $$\text{Percentage} = \left(\frac{\text{Count of documents with } status = \text{"Present"}}{\text{Total documents for student}}\right) \times 100$$

### Q6: Why did you choose Vite instead of Create React App (CRA)?
> **Answer**: CRA is deprecated and uses Webpack, which bundles the whole application upfront. Vite uses native ES Modules (ESM) in development and esbuild for lightning-fast server start and instantaneous Hot Module Replacement (HMR).

---

## 10. Local Setup & Execution Guide

### Prerequisites
* Node.js (v18 or higher)
* MongoDB (Community Server running locally on `mongodb://127.0.0.1:27017` or MongoDB Atlas URI)

### Backend Setup
```bash
cd backend
npm install
npm run dev
# Server starts on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Vite app opens on http://localhost:5173
```
