let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "All";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");
    const priority = document.getElementById("priority");
    const dueDate = document.getElementById("dueDate");

    const title = input.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        title: title,
        priority: priority.value,
        dueDate: dueDate.value,
        completed: false
    });

    input.value = "";
    dueDate.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    list.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(search);

        const matchesFilter =
            currentFilter === "All" ||
            (currentFilter === "Pending" && !task.completed) ||
            (currentFilter === "Completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    if (filteredTasks.length === 0) {
        list.innerHTML = '<p class="empty">No tasks found!</p>';
    }

    filteredTasks.forEach(task => {
        const div = document.createElement("div");

        div.className = "task-item";

        const info = document.createElement("div");
        info.className = "task-info" +
            (task.completed ? " completed" : "");

        const heading = document.createElement("h3");
        heading.textContent = task.title;

        const priorityText = document.createElement("p");
        priorityText.textContent = "Priority: " + task.priority;
        priorityText.className = "priority " + task.priority;

        const dateText = document.createElement("p");
        dateText.textContent = "Due Date: " +
            (task.dueDate || "Not set");

        info.append(heading, priorityText, dateText);

        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed
            ? "Undo" : "Complete";
        completeBtn.onclick = () => toggleTask(task.id);

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        div.append(info, completeBtn, editBtn, deleteBtn);
        list.appendChild(div);
    });

    updateStats();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? {...task, completed: !task.completed}
            : task
    );

    saveTasks();
    displayTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {
        task.title = newTitle.trim();
        saveTasks();
        displayTasks();
    }
}

function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        displayTasks();
    }
}

function setFilter(filter) {
    currentFilter = filter;
    displayTasks();
}

function updateStats() {
    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => !task.completed).length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;
}

displayTasks();