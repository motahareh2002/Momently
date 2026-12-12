import "./style.css";
import { renderDashboard } from "./pages/dashboard";
import { createIcons, icons } from "lucide";
import { renderTasks } from "./utils/render-tasks";
import { renderAllTasks } from "./pages/AllTasks";
import { renderDashboardContent } from "./pages/dashboard";
document.querySelector("#app").innerHTML = renderDashboard();
createIcons({
  icons,
});
const pageContent = document.querySelector("#page-content");
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const href = link.getAttribute("href")
  if(href === '#AllTasks'){
    e.preventDefault();
    let tasks = JSON.parse(localStorage.getItem("tasks")) || []
    pageContent.innerHTML = renderAllTasks(tasks ||  "No tasks here");

  }
  if(href === '#dashboard'){
    e.preventDefault();
    pageContent.innerHTML = renderDashboardContent();
  }
  createIcons({
    icons,
  });
});

const menuButton = document.querySelector("#menu-toggle");
const sidebar = document.querySelector("#sidebar");
const newTask = document.querySelector("#newTask");
const modalTask = document.querySelector("#modalTask");
const closeModal = document.querySelector("#closeModal");
const titleTask = document.querySelector("#titleTask");
const detailsTask = document.querySelector("#detailsTask");
const Prority = document.querySelector("#Prority");
const categoryTask = document.querySelector("#categoryTask");
const createTask = document.querySelector("#createTask");
const taskList = document.querySelector("#taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 
document.querySelector("#totalTasks").textContent = tasks.length;

menuButton.addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
});
document.querySelector("#closeSide").addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
});

// show modal add new task
newTask.addEventListener("click", () => {
  modalTask.classList.toggle("hidden");
  modalTask.classList.add("flex");
});
closeModal.addEventListener("click", () => {
  modalTask.classList.toggle("hidden");
  modalTask.classList.add("flex");
});
modalTask.addEventListener("click", (e) => {
  if (e.target === modalTask) {
    modalTask.classList.toggle("hidden");
    modalTask.classList.add("flex");
  }
});
// createTask
createTask.addEventListener("click", (e) => {
  e.preventDefault();

  if (
    titleTask.value.trim() &&
    detailsTask.value.trim() &&
    Prority.value.trim() &&
    categoryTask.value.trim()
  ) {
    tasks.push({
      id: crypto.randomUUID(),
      titleTask: titleTask.value,
      detailsTask: detailsTask.value,
      Prority: Prority.value,
      categoryTask: categoryTask.value,
      isComplete: false,
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    document.querySelector("#totalTasks").textContent = tasks.length;
    console.log(document.querySelector("#totalTasks").textContent);
    modalTask.classList.toggle("hidden");
    modalTask.classList.add("flex");
    // add tasks in task list
    taskList.innerHTML = renderTasks(tasks.slice(-4).reverse());
  } else {
    alert("Please complete form");
  }

  titleTask.value = "";
  detailsTask.value = "";
  categoryTask.value = "";
});

let compeleted = tasks.filter((el) => {
  return el.isComplete;
});
let completedTasks = compeleted.length;
document.querySelector("#completedTasks").textContent = completedTasks;
taskList.addEventListener("click", (e) => {
  const task = tasks.find((el) => {
    return el.id === e.target.dataset.id;
  });
  task.isComplete = !task.isComplete;
  if (task.isComplete) {
    completedTasks++;
    document.querySelector("#completedTasks").textContent = completedTasks;
    document.querySelector("#pendingTasks").textContent =
      tasks.length - completedTasks;
  } else if (!task.isComplete) {
    completedTasks--;
    document.querySelector("#completedTasks").textContent = completedTasks;
    document.querySelector("#pendingTasks").textContent =
      tasks.length - completedTasks;
  }
  taskList.innerHTML = renderTasks(tasks.slice(-4).reverse());
  localStorage.setItem("tasks", JSON.stringify(tasks));
});
taskList.innerHTML = renderTasks(tasks.slice(-4).reverse());
document.querySelector("#pendingTasks").textContent =
  tasks.length - completedTasks;
