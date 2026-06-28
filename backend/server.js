const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);
app.use(
 "/api/teachers",
 require("./routes/teacherRoutes")
);

app.listen(process.env.PORT, () => {
  console.log("Server Running");
});
app.use(
  "/api/password",
  require("./routes/passwordRoutes")
);
app.use(

 "/api/password",

 require(
  "./routes/passwordRoutes"
 )

);