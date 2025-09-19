import express from "express";
import userRoutes from "./routes/user.routes.js";
import groupRoutes from "./routes/group.routes.js";
import groupStudentRoutes from "./routes/groupStudent.routes.js";
import { sequelize } from "./lib/db.connection.js";

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/groups", groupRoutes);
app.use("/group-students", groupStudentRoutes);

sequelize.sync().then(() => {
  console.log("Database connected");
  app.listen(4000, () => console.log("Server running on port 4000"));
});
