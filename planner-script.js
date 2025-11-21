// Get elements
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

  // Create list item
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

  // Reset fields
  taskTitleInput.value = "";
  taskDueInput.value = "";

  // Mark complete
  const checkbox = li.querySelector(".task-checkbox");
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
  });

  // Delete task
  const deleteBtn = li.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateEmptyState();
  });

  applyFilter(currentFilter);
});

// Show/hide "No tasks yet"
function updateEmptyState() {
  emptyState.style.display = tasksContainer.children.length === 0 ? "block" : "none";
}

// Filter buttons
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    applyFilter(currentFilter);
  });
});

// Apply filter
function applyFilter(filter) {
  const tasks = tasksContainer.querySelectorAll(".task-item");

  tasks.forEach((task) => {
    const category = task.dataset.category;
    if (filter === "All" || filter === category) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}
