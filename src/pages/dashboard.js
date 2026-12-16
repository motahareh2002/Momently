 import { renderTasks } from "../utils/render-tasks";
import gift from "../assets/image/gift.png";


export function renderDashboardContent(){
    return`
                <section class="p-6 flex flex-col items-start md:flex-row  md:justify-between md:items-center"> 
                        <div>
                            <h1 class="text-3xl font-bold text-forest">    
                            Good Morning Motahareh
                        </h1>
                        <h6 class="my-7">Let's make today productive</h6> 
                        </div>
                        <button id="newTask" class="flex cursor-pointer items-center bg-sage-light px-10 p-2 text-xs rounded-2xl">
                            <i data-lucide="plus" class="mr-2"></i>
                            <span>Add New Task</span>
                        </button>
                </section>
                <section class="grid grid-cols-2 gap-3 md:flex justify-between pb-6 pt-1 px-6 text-xs md:text-xl">
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-86 md:h-36 rounded-3xl shadow">
                        <i data-lucide="list-todo" class="w-5 h-6"></i>
                        <p>Total</p>
                        <span id="totalTasks">0</span>
                    </div>
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-86 md:h-36 rounded-3xl shadow">
                        <i data-lucide="check-circle-2" class="w-5 h-6"></i>
                        <p>Completed</p>
                        <span id="completedTasks">0</span>
                    </div>
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-86 md:h-36 rounded-3xl shadow">
                        <i data-lucide="clock-3" class="w-5 h-6"></i>
                        <p>Pending</p>
                        <span id="pendingTasks">0</span>
                    </div> 
                </section>
                <div class="grid md:grid-cols-2">
                    <section class="p-6 m-6 rounded-2xl bg-sage-light flex items-center justify-between">
                        <div class="grid grid-col-1">
                            <span class="text-forest">Next Big Moment</span>
                            <span class="text-forest font-bold text-3xl">
                                Your Birthday
                            </span>
                            <span class="text-[#77796f] font-bold text-2xl">12 Days Left</span>
                            <span class="text-[#77796f]">December 26,2026</span>
                        </div>
                        <img src="${gift}" alt="gift" class="w-20 h-20 md:w-42 md:h-42">
                    </section>
                    <section class="p-6 m-6 rounded-2xl bg-white ">
                        <div class="flex items-center justify-between">
                            <span class="font-bold">Today's Tasks</span>
                            <a href="#" class="text-[0.65rem] flex items-center text-gray-400">
                                <span>View All</span>
                                <i data-lucide="arrow-right" class="w-3 h-5"></i>
                            </a>
                        </div>
                        <div class="flex flex-col justify-between mt-2" id="taskList">
                           No tasks here
                        </div>
                    </section>
                </div>
    `
}



export function initDashboard() {

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const newTask = document.querySelector("#newTask");
  const taskList = document.querySelector("#taskList");

  const modalTask = document.querySelector("#modalTask");
  const closeModal = document.querySelector("#closeModal");

  const titleTask = document.querySelector("#titleTask");
  const detailsTask = document.querySelector("#detailsTask");
  const Prority = document.querySelector("#Prority");
  const categoryTask = document.querySelector("#categoryTask");
  const createTask = document.querySelector("#createTask");

  const totalTasks = document.querySelector("#totalTasks");
  const completedTasks = document.querySelector("#completedTasks");
  const pendingTasks = document.querySelector("#pendingTasks");


  // Update statistics
  function updateStats() {

    const completed = tasks.filter(task => task.isComplete).length;

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = completed;
    pendingTasks.textContent = tasks.length - completed;

  }


  // Save tasks
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }


  // Render dashboard tasks
  function updateTaskList() {
    taskList.innerHTML = renderTasks(tasks.slice(-4).reverse());
  }
  // Initial render
  updateStats();
  updateTaskList();


  // Open modal
  newTask.addEventListener("click", () => {
    modalTask.classList.remove("hidden");
    modalTask.classList.add("flex");
  });


  // Close modal
  closeModal.addEventListener("click", () => {
    modalTask.classList.add("hidden");
    modalTask.classList.remove("flex");
  });


  // Close modal by clicking outside
  modalTask.addEventListener("click", (e) => {
    if (e.target === modalTask) {
      modalTask.classList.add("hidden");
      modalTask.classList.remove("flex");
    }
  });


  // Create new task
  createTask.addEventListener("click", (e) => {

    e.preventDefault();

    if (
      titleTask.value.trim() &&
      detailsTask.value.trim() &&
      Prority.value.trim() &&
      categoryTask.value.trim()
    ) {
      tasks = JSON.parse(localStorage.getItem("tasks")) || []
      tasks.push({
        id: crypto.randomUUID(),
        titleTask: titleTask.value.trim(),
        detailsTask: detailsTask.value.trim(),
        Prority: Prority.value,
        categoryTask: categoryTask.value,
        isComplete: false,
      });
      location.reload()
      saveTasks();

      updateStats();
      updateTaskList();

      modalTask.classList.add("hidden");
      modalTask.classList.remove("flex");

      titleTask.value = "";
      detailsTask.value = "";
      categoryTask.value = "";

    }
    //  else {
    //   alert("Please complete form");
    // }

  });


  // Toggle task completion
  taskList.addEventListener("click", (e) => {

    const clickedElement = e.target.closest("[data-id]");

    if (!clickedElement) return;

    const task = tasks.find(
      task => task.id === clickedElement.dataset.id
    );

    if (!task) return;

    task.isComplete = !task.isComplete;

    saveTasks();

    updateStats();
    updateTaskList();

  });

}