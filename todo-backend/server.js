const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

// GET all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
    const task = req.body.task;
    tasks.push(task);
    res.json({ message: "Task added" });
});

// DELETE task
app.delete("/tasks/:task", (req, res) => {
    const taskToDelete = req.params.task;
    tasks = tasks.filter(task => task !== taskToDelete);
    res.json({ message: "Task deleted" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});