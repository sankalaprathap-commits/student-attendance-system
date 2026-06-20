import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Profile() {

  const name =
    localStorage.getItem("name");

  const email =
    localStorage.getItem("email");

  const role =
    localStorage.getItem("role");

  const className =
    localStorage.getItem("className");

  const attendance =
    localStorage.getItem("attendance");

  return (

    <>
      <Sidebar />

      <div className="dashboard">

        <Navbar />

        <div className="profile-card">

  <h1>
    My Profile
  </h1>

  <hr />

  <div className="profile-details">

    <div className="detail-row">
  <span>Name</span>
  <strong>{name}</strong>
</div>

<div className="detail-row">
  <span>Email</span>
  <strong>{email}</strong>
</div>

<div className="detail-row">
  <span>Role</span>
  <strong>{role}</strong>
</div>

<div className="detail-row">
  <span>Class</span>
  <strong>{className}</strong>
</div>

<div className="detail-row">
  <span>Attendance</span>
  <strong>{attendance}%</strong>
</div>

  </div>

</div>
      </div>

    </>

  );

}

export default Profile;