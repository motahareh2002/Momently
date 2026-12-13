import { renderAllTask } from "../utils/render-all-task";
export function renderAllTasks(tasks) {
  return `  
    <div>
            <section class="p-6 flex flex-col items-start md:flex-row  md:justify-between md:items-center"> 
                        <div>
                            <h1 class="text-3xl font-bold text-forest">    
                            My Tasks
                        </h1>
                        <h6 class="my-7">Orgenize your tasks and stay on track</h6> 
                        </div>
                        <button id="newTask" class="text-white font-bold flex cursor-pointer items-center bg-sage px-10 p-2 text-xs rounded-2xl">
                            <i data-lucide="plus" class="mr-2"></i>
                            <span class="">Add New Task</span>
                        </button>
                </section>   
                <section class="p-6 font-bold flex flex-col  md:flex-row justify-between items-center">
                    <div>
                        <button class="text-white bg-forest mx-2 py-2 px-3 rounded-lg cursor-pointer task-filter" data-filter="all">All</button>
                        <button class="text-sage bg-sage-light mx-2 py-2 px-3 rounded-lg cursor-pointer task-filter"  data-filter="pending">Pending</button>
                        <button  class="text-sage bg-sage-light mx-2 py-2 px-3 rounded-lg cursor-pointer task-filter" data-filter="completed">Completed</button>
                    </div> 
                        <input placeholder="search..." type="text" class=" mt-8 md:mt-0 outline-none border border-gray-500 p-2.5 bg-white rounded-xl">
                    
                </section>
                <section>
                    <div class="flex flex-col p-6 justify-between md:grid grid-cols-2 gap-x-3" id="AlltaskList"> 
                    ${renderAllTask(tasks)}
                        </div>
                </section>
    </div>
    `;
}

export function initAllTasks() {
  const newTask = document.querySelector("#newTask");
  const modalTask = document.querySelector("#modalTask");
  const allTaskList = document.querySelector("#AlltaskList");

  // filter
  const filterButtons = document.querySelectorAll(".task-filter");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
      console.log(filter);
      if (filter === "pending") {
        tasks = tasks.filter((task) => !task?.isComplete);
        
      } else if (filter === "completed") {
        tasks = tasks.filter((task) => task?.isComplete);
      }

      allTaskList.innerHTML = renderAllTask(tasks.reverse());

      filterButtons.forEach((btn) => {
        btn.classList.remove("bg-forest","text-white");
        btn.classList.add("bg-sage-light","text-sage");
      });
      button.classList.remove("bg-sage-light","text-sage");
      button.classList.add("bg-forest","text-white");
    });
  });






  newTask.addEventListener("click", () => {
    modalTask.classList.remove("hidden");
    modalTask.classList.add("flex");
  });
  allTaskList.addEventListener("click", (e) => {
    const clickedElement = e.target.closest("[data-id");
    if (!clickedElement) return;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const task = tasks.find((task) => task.id === clickedElement.dataset.id);
    if (!task) return;
    task.isComplete = !task.isComplete;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    allTaskList.innerHTML = renderAllTask(tasks.reverse());
  });
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
}
