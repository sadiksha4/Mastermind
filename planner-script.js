// Grab elements
const taskTitleInput = document.getElementById("taskTitle");
const taskCategorySelect = document.getElementById("taskCategory");
const taskDueInput = document.getElementById("taskDue");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasksContainer = document.getElementById("tasksContainer");
const emptyState = document.getElementById("emptyState");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "All";

// Add task
addTaskBtn.addEventListener("click", () => {
  const title = taskTitleInput.value.trim();
  const category = taskCategorySelect.value;
  const dueDate = taskDueInput.value;

  if (title === "") {
    alert("Please enter a task title.");
    return;
  }

  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.category = category;

  li.innerHTML = `
    <div class="task-main">
      <input type="checkbox" class="task-checkbox">
      <div class="task-content">
        <div class="task-title">${title}</div>
        <div class="task-meta">
          <span class="category-tag category-${category}">${category}</span>
          ${dueDate ? `<span>Due: ${dueDate}</span>` : `<span>No due date</span>`}
        </div>
      </div>
    </div>
    <button class="delete-btn">Delete</button>
  `;

  tasksContainer.appendChild(li);
  updateEmptyState();

  taskTitleInput.value = "";
  taskDueInput.value = "";

  // Completed checkbox
  const checkbox = li.querySelector(".task-checkbox");
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
  });

  // Delete button
  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
    updateEmptyState();
  });

  applyFilter(currentFilter);
});

// Update empty state
function updateEmptyState() {
  emptyState.style.display = tasksContainer.children.length === 0 ? "block" : "none";
}

// Filters
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    applyFilter(currentFilter);
  });
});

function applyFilter(filter) {
  const tasks = tasksContainer.querySelectorAll(".task-item");

  tasks.forEach((task) => {
    const category = task.dataset.category;
    task.style.display = filter === "All" || filter === category ? "flex" : "none";
  });
}
