const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const Task = require("./models/Task");
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use("/api/auth", authRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((error) => console.log(error));

app.get("/", (req, res) => {
  res.send("SmartTaskHub Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.get("/test-task", async (req, res) => {
  try {
    const task = new Task({
      title: "Learn Mongoose",
      description: "Practice schema creation",
      status: "pending",
    });

    await task.save();

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});