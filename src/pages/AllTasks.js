import { createIcons, icons } from "lucide";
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
                    <div class="md:w-1/2">
                        <button class="text-white bg-forest mx-2 py-2 px-3 rounded-lg cursor-pointer task-filter" data-filter="all">All</button>
                        <button class="text-sage bg-sage-light mx-2 py-2 px-3 rounded-lg cursor-pointer task-filter"  data-filter="pending">Pending</button>
                        <button  class="text-sage bg-sage-light mx-2 py-2 px-3 rounded-lg cursor-pointer task-filter" data-filter="completed">Completed</button>
                    </div> 
                    <input 
                        placeholder="search..." 
                        type="text" 
                        id="searchBox"
                        class=" mt-8 md:mt-0 outline-none border border-gray-500 p-2.5 bg-white rounded-xl md:w-1/3">
                    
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
  let currentFilter = "all";
  // filter
  const filterButtons = document.querySelectorAll(".task-filter");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      currentFilter = button.dataset.filter;
      let tasks = JSON.parse(localStorage.getItem("tasks"))||  [];
      if (filter === "pending") {
        tasks = tasks.filter((task) => !task?.isComplete);
      } else if (filter === "completed") {
        tasks = tasks.filter((task) => task?.isComplete);
      }

      allTaskList.innerHTML = renderAllTask(tasks.reverse());

      filterButtons.forEach((btn) => {
        btn.classList.remove("bg-forest", "text-white");
        btn.classList.add("bg-sage-light", "text-sage");
      });
      button.classList.remove("bg-sage-light", "text-sage");
      button.classList.add("bg-forest", "text-white");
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
    createIcons({ icons });
  });

  //   search box
  const searchBox = document.querySelector("#searchBox");
  searchBox.addEventListener("input", (e) => {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const serachValue = e.target.value.toLowerCase().trim();


    // filter by state
    if(currentFilter === "completed"){
        tasks = tasks.filter(t => t.isComplete)
    }else if(currentFilter === "pending"){
        tasks = tasks.filter(t => !t.isComplete)
    }
    const filterTask = tasks.filter((task) => {
      return task.titleTask.toLowerCase().includes(serachValue);
    }); 
    allTaskList.innerHTML = renderAllTask(filterTask.reverse());
  });


// remove task from All tasks
allTaskList.addEventListener("click",(e)=>{
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const closeTask = e.target.closest(".closeTask")
    if(!closeTask) return 
    const taskElement = closeTask.closest("[data-task]")
    const taskId = taskElement.dataset.task
    const taskRemove = tasks.findIndex((t)=> { t?.id === taskId} )
    tasks.splice(taskRemove, 1) 
    localStorage.getItem("tasks")
    localStorage.setItem("tasks", JSON.stringify(tasks));

    allTaskList.innerHTML = renderAllTask(tasks.slice().reverse())

    createIcons({ icons });
    // location.reload()
})
 

}