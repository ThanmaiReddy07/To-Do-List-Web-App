let pendingList = document.getElementById("pendingList");
let completedList = document.getElementById("completedList");

function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();
  const now = new Date().toLocaleString();

  if (!title || !desc) {
    alert("Please fill out both fields.");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <strong>${title}</strong><br>
    ${desc}<br>
    <small>Added: ${now}</small><br>
    <button onclick="markComplete(this)">Complete</button>
    <button onclick="editTask(this)">Edit</button>
    <button onclick="deleteTask(this)">Delete</button>
  `;
  pendingList.appendChild(li);

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";
}

function markComplete(btn) {
  const task = btn.parentElement;
  const now = new Date().toLocaleString();
  task.querySelector("button").remove(); // remove 'Complete' button
  task.innerHTML += `<br><small>Completed: ${now}</small>`;
  completedList.appendChild(task);
}

function deleteTask(btn) {
  btn.parentElement.remove();
}

function editTask(btn) {
  const task = btn.parentElement;
  const title = prompt("Edit title:", task.querySelector("strong").textContent);
  const desc = prompt("Edit description:", task.childNodes[2].textContent);

  if (title && desc) {
    task.querySelector("strong").textContent = title;
    task.childNodes[2].textContent = desc;
  }
}