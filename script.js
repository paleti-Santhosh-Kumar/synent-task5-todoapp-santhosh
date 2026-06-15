const taskList =
document.getElementById("taskList");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        taskInput.style.animation = "shake 0.5s ease-in-out";
        taskInput.addEventListener("animationend", () => {
            taskInput.style.animation = "";
        });
        return;
    }

    tasks.push({

        text: taskText,

        completed: false
    });

    saveTasks();

    taskInput.value = "";

    displayTasks();
}

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li =
        document.createElement("li");

        if (task.completed) {

            li.classList.add("completed");
        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div class="task-buttons">

                <button
                class="complete-btn"
                onclick="toggleTask(${index})">
                ✔
                </button>

                <button
                class="delete-btn"
                onclick="deleteTask(${index})">
                ✖
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(index) {

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    displayTasks();
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}