
const API_URL = "http://localhost:3000/api/todos";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Get tasks from REST API
async function getTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();
        displayTasks(tasks);
    } catch (error) {
        alert("Unable to connect to the server!");
    }
}

// Display tasks
function displayTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.title;

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", () => {
            updateTask(task.id, !task.completed);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.append(span, completeButton, deleteButton);
        taskList.appendChild(li);
    });
}

// Add task using POST
async function addTask() {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        taskInput.value = "";
        getTasks();
    } catch (error) {
        alert("Unable to add task. Check the server.");
    }
}

// Update task using PUT
async function updateTask(id, completed) {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed })
    });

    getTasks();
}

// Delete task using DELETE
async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    getTasks();
}

// Load tasks when page opens
getTasks();
