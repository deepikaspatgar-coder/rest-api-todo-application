
const express = require("express");
const cors = require("cors")
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static(__dirname));

let todos = [];
let nextId = 1;

app.get("/api/todos", (req, res) => {
    res.json(todos);
});

app.post("/api/todos", (req, res) => {
    const { title } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ message: "Task title is required" });
    }

    const todo = {
        id: nextId++,
        title: title.trim(),
        completed: false
    };

    todos.push(todo);
    res.status(201).json(todo);
});

app.put("/api/todos/:id", (req, res) => {
    const todo = todos.find(t => t.id === Number(req.params.id));

    if (!todo) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (req.body.title !== undefined) todo.title = req.body.title;
    if (req.body.completed !== undefined) todo.completed = req.body.completed;

    res.json(todo);
});

app.delete("/api/todos/:id", (req, res) => {
    const index = todos.findIndex(t => t.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    todos.splice(index, 1);
    res.json({ message: "Task deleted successfully" });
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});