const STORAGE_KEY = "tm.tasks.v1";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let filter = "all";

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addForm = document.getElementById("addForm");
const emptyEl = document.getElementById("empty");
const countsEl = document.getElementById("counts");

document.getElementById("showAll").onclick = () => { filter="all"; render(); };
document.getElementById("showActive").onclick = () => { filter="active"; render(); };
document.getElementById("showCompleted").onclick = () => { filter="completed"; render(); };
document.getElementById("clearCompleted").onclick = () => {
  tasks = tasks.filter(t => !t.done);
  save(); render();
};

addForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if(!title) return;
  tasks.unshift({ id: Date.now(), title, done: false });
  save();
  taskInput.value = "";
  render();
});

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }

function render() {
  taskList.innerHTML = "";
  const filtered = tasks.filter(t =>
    filter === "all" ? true :
    filter === "active" ? !t.done :
    t.done
  );

  if(filtered.length === 0) emptyEl.style.display = "block";
  else emptyEl.style.display = "none";

  filtered.forEach(t => {
    const li = document.createElement("li");
    li.className = "task" + (t.done ? " completed" : "");

    const title = document.createElement("span");
    title.textContent = t.title;

    const actions = document.createElement("div");

    const toggle = document.createElement("button");
    toggle.textContent = t.done ? "Undo" : "Done";
    toggle.onclick = () => { t.done = !t.done; save(); render(); };

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => { tasks = tasks.filter(x => x.id !== t.id); save(); render(); };

    actions.append(toggle, del);
    li.append(title, actions);
    taskList.appendChild(li);
  });

  countsEl.textContent =
    `${tasks.length} total — ${tasks.filter(t => t.done).length} completed`;
}

render();
