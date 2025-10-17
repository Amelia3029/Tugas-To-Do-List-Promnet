const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const errorMessage = document.getElementById("errorMessage");

// Muat data dari localStorage
document.addEventListener("DOMContentLoaded", loadData);

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const task = input.value.trim();

  if (task === "") {
    errorMessage.textContent = "Field tidak boleh kosong.";
    input.classList.add("invalid");
    input.classList.remove("valid");
    return;
  }

  errorMessage.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");

  addTask(task);
  saveToLocalStorage(task);
  input.value = "";
});

function addTask(task, completed = false) {
  const li = document.createElement("li");
  li.textContent = task;

  if (completed) li.classList.add("completed");

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(deleteBtn);
  list.appendChild(li);
}

// Simpan data ke localStorage
function saveToLocalStorage(task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: task, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Muat data saat pertama kali
function loadData() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(t => addTask(t.text, t.completed));
}

// Update data lokal saat ada perubahan
function updateLocalStorage() {
  const tasks = [];
  document.querySelectorAll("#todoList li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

