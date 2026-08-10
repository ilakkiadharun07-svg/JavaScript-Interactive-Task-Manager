// ================= GET HTML ELEMENTS =================

let taskInput = document.getElementById("taskInput");

let addTaskBtn = document.getElementById("addTaskBtn");

let searchInput = document.getElementById("searchInput");

let taskList = document.getElementById("taskList");

let emptyMessage = document.getElementById("emptyMessage");

let totalCount = document.getElementById("totalCount");

let pendingCount = document.getElementById("pendingCount");

let completedCount = document.getElementById("completedCount");

let filterButtons = document.querySelectorAll(".filter-btn");


// ================= TASK ARRAY =================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// ================= ADD TASK =================

addTaskBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


function addTask() {

    let taskText = taskInput.value.trim();


    if (taskText === "") {

        alert("Please enter a task.");

        return;

    }


    let task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(task);


    saveTasks();


    taskInput.value = "";


    displayTasks();

}


// ================= DISPLAY TASKS =================

function displayTasks() {

    taskList.innerHTML = "";


    let searchText =
        searchInput.value.toLowerCase();


    let filteredTasks = tasks.filter(function(task) {


        // Search filter

        let matchesSearch =
            task.text.toLowerCase().includes(searchText);


        // Status filter

        let matchesFilter = true;


        if (currentFilter === "pending") {

            matchesFilter = task.completed === false;

        }


        if (currentFilter === "completed") {

            matchesFilter = task.completed === true;

        }


        return matchesSearch && matchesFilter;

    });


    // Show empty message

    if (filteredTasks.length === 0) {

        emptyMessage.style.display = "block";

    }

    else {

        emptyMessage.style.display = "none";

    }


    // Create task elements

    filteredTasks.forEach(function(task) {

        createTaskElement(task);

    });


    updateCounters();

}


// ================= CREATE TASK ELEMENT =================

function createTaskElement(task) {

    let taskItem =
        document.createElement("div");


    taskItem.className = "task-item";


    // Task text

    let taskText =
        document.createElement("p");


    taskText.className = "task-text";


    taskText.innerText = task.text;


    if (task.completed) {

        taskText.classList.add("completed");

    }


    // Buttons container

    let actions =
        document.createElement("div");


    actions.className = "task-actions";


    // Complete button

    let completeButton =
        document.createElement("button");


    completeButton.className =
        "complete-btn";


    completeButton.innerHTML =
        '<i class="bi bi-check-lg"></i>';


    completeButton.addEventListener(
        "click",
        function() {

            toggleTask(task.id);

        }
    );


    // Delete button

    let deleteButton =
        document.createElement("button");


    deleteButton.className =
        "delete-btn";


    deleteButton.innerHTML =
        '<i class="bi bi-trash"></i>';


    deleteButton.addEventListener(
        "click",
        function() {

            deleteTask(task.id);

        }
    );


    actions.appendChild(completeButton);

    actions.appendChild(deleteButton);


    taskItem.appendChild(taskText);

    taskItem.appendChild(actions);


    taskList.appendChild(taskItem);

}


// ================= COMPLETE TASK =================

function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });


    saveTasks();

    displayTasks();

}


// ================= DELETE TASK =================

function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });


    saveTasks();

    displayTasks();

}


// ================= SEARCH =================

searchInput.addEventListener(
    "input",
    function() {

        displayTasks();

    }
);


// ================= FILTER =================

filterButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {


            currentFilter =
                button.dataset.filter;


            // Remove active class

            filterButtons.forEach(function(btn) {

                btn.classList.remove("active");

                btn.classList.remove("btn-primary");

                btn.classList.add("btn-outline-primary");

            });


            // Add active class

            button.classList.add("active");

            button.classList.remove("btn-outline-primary");

            button.classList.add("btn-primary");


            displayTasks();

        }
    );

});


// ================= COUNTERS =================

function updateCounters() {

    let total =
        tasks.length;


    let completed =
        tasks.filter(function(task) {

            return task.completed === true;

        }).length;


    let pending =
        tasks.filter(function(task) {

            return task.completed === false;

        }).length;


    totalCount.innerText = total;

    completedCount.innerText = completed;

    pendingCount.innerText = pending;

}


// ================= LOCAL STORAGE =================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// ================= INITIAL DISPLAY =================

displayTasks();