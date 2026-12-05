const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const roleRoutes=require("./routes/roleRoutes");
const assignRoleRoutes=require("./routes/assignRoleRoutes");
const taskRoutes = require("./routes/taskRoutes");
const courseRoutes = require("./routes/courseRoutes");
const certificationRoutes = require("./routes/certificationRoutes");
const examScheduleRoutes = require("./routes/examScheduleRoutes");
const internRoutes = require("./routes/internRoutes");
const developerRoutes = require("./routes/developerRoutes");
const projectRoutes = require("./routes/projectRoutes");





dotenv.config();

connectDB();

const app = express();
app.use(cors());

app.use(express.json());


app.use("/api/users", userRoutes);
app.use("/api/roles",roleRoutes);
app.use("/api/assignRoles",assignRoleRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/certifications", certificationRoutes);
app.use("/api/exams", examScheduleRoutes);
app.use("/api/intern", internRoutes);
app.use("/api/developer", developerRoutes);
app.use("/api/projects", projectRoutes);




const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
