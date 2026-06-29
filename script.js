function updateEmptyMessage() {
  let taskList = document.getElementById("taskList");
  let msg = document.getElementById("emptyMessage");

  if (taskList.children.length === 0) {
    msg.style.display = "block";
  } else {
    msg.style.display = "none";
  }
}function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList li span").forEach((task) => {
    tasks.push({
      text: task.textContent,
      completed: task.style.textDecoration === "line-through"
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTask(taskText, completed = false) {
  let li = document.createElement("li");

  // Task text
  let span = document.createElement("span");
  span.textContent = taskText;

  if (completed) {
    span.style.textDecoration = "line-through";
  }

  // Mark complete
  span.onclick = function () {
    if (span.style.textDecoration === "line-through") {
      span.style.textDecoration = "none";
    } else {
      span.style.textDecoration = "line-through";
    }
    saveTasks();
  };

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.onclick = function () {
    li.remove();
    updateEmptyMessage();
    saveTasks();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
updateEmptyMessage();
}

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  createTask(taskText);
  saveTasks();

  taskInput.value = "";
}

// Load saved tasks when page opens
window.onload = function () {
  let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach((task) => {
    createTask(task.text, task.completed);
  });
  updateEmptyMessage();
};
document.getElementById("taskInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});