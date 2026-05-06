require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Task Manager API is running" });
});

app.use("/api/auth", require("./api/routes/authRoutes"));
app.use("/api/tasks", require("./api/routes/taskRoutes"));
app.use("/api/admin", require("./api/routes/adminRoutes"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});